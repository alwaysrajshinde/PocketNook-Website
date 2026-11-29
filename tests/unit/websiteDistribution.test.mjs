import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

import {
  DEFAULT_APK_MANIFEST_URL,
  OFFICIAL_PACKAGE_ID,
  DEFAULT_MIN_ANDROID_VERSION,
  buildCanonicalApkPayload,
  verifyApkManifestSignature,
  validateApkManifestSecurity,
  fetchLatestStableApkInfo,
  formatApkFileSize
} from '../../src/services/apkDistributionService.js';
import { resolveRouteKey, ROUTES } from '../../src/services/siteRouter.js';

function createSigningPair() {
  const { publicKey, privateKey } = crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
  const publicJwk = publicKey.export({ format: 'jwk' });
  const privatePem = privateKey.export({ format: 'pem', type: 'pkcs8' });
  const signApkManifest = (m) => ({
    ...m,
    signatureAlgorithm: 'ECDSA-P256-SHA256-P1363',
    signature: crypto
      .sign('sha256', Buffer.from(buildCanonicalApkPayload(m), 'utf8'), {
        key: privateKey,
        dsaEncoding: 'ieee-p1363'
      })
      .toString('base64')
  });
  return { publicJwk, privatePem, signApkManifest };
}

test('APK manifest generator & verification accept signed stable APK and reject test/OTA-ZIP/tampered manifests', async () => {
  const { publicJwk, privatePem, signApkManifest } = createSigningPair();
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'pn-web-apk-'));
  const apkPath = path.join(tmpDir, 'PocketNook-v2.4.8-release.apk');
  const manifestOut = path.join(tmpDir, 'apk-manifest.json');
  await fs.writeFile(apkPath, Buffer.from('PK-signed-apk-binary'));

  try {
    execFileSync(
      process.execPath,
      [
        path.resolve('scripts/generate-apk-manifest.mjs'),
        '--apk', apkPath,
        '--version', '2.4.8',
        '--versionCode', '20',
        '--downloadUrl', 'https://github.com/alwaysrajshinde/PocketNook/releases/download/v2.4.8/PocketNook-v2.4.8-release.apk',
        '--notes', 'Production v2.4.8 release.',
        '--out', manifestOut
      ],
      { env: { ...process.env, UPDATE_SIGNING_PRIVATE_KEY_PEM: privatePem } }
    );

    const generated = JSON.parse(await fs.readFile(manifestOut, 'utf8'));
    assert.equal(generated.packageId, OFFICIAL_PACKAGE_ID);
    assert.equal(generated.channel, 'stable');
    assert.equal(generated.version, '2.4.8');
    assert.equal(generated.versionCode, 20);
    assert.equal(generated.minimumAndroidVersion, DEFAULT_MIN_ANDROID_VERSION);

    const sigRes = await verifyApkManifestSignature(generated, publicJwk);
    assert.equal(sigRes.valid, true);

    const secRes = await validateApkManifestSecurity(generated, { publicKeyJwk: publicJwk });
    assert.equal(secRes.valid, true);

    // Reject test release manifest generation
    assert.throws(() => {
      execFileSync(
        process.execPath,
        [
          path.resolve('scripts/generate-apk-manifest.mjs'),
          '--apk', apkPath,
          '--version', '2.4.7-ota-test',
          '--versionCode', '9',
          '--downloadUrl', 'https://github.com/alwaysrajshinde/PocketNook/releases/download/v2.4.7-ota-test/PocketNook-v2.4.7-release.apk',
          '--out', manifestOut
        ],
        { env: { ...process.env, UPDATE_SIGNING_PRIVATE_KEY_PEM: privatePem }, stdio: 'pipe' }
      );
    });

    // Reject non-.apk download URL
    await assert.rejects(
      validateApkManifestSecurity(
        signApkManifest({
          ...generated,
          downloadUrl: 'https://github.com/alwaysrajshinde/PocketNook/releases/download/v2.4.8/pocketnook-web-v2.4.8.zip'
        }),
        { publicKeyJwk: publicJwk }
      ),
      /\.apk/i
    );

    // Reject test-channel manifest
    await assert.rejects(
      validateApkManifestSecurity(
        signApkManifest({
          ...generated,
          channel: 'test',
          downloadUrl: 'https://github.com/alwaysrajshinde/PocketNook/releases/download/v2.4.7-ota-test/PocketNook-v2.4.7-release.apk'
        }),
        { publicKeyJwk: publicJwk }
      ),
      /stable releases|test release/i
    );

    // Reject tampered SHA-256
    await assert.rejects(
      validateApkManifestSecurity({ ...generated, sha256: 'e'.repeat(64) }, { publicKeyJwk: publicJwk }),
      /signature/i
    );
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

test('fetchLatestStableApkInfo handles 404 gracefully, blocks test manifest URLs, and verifies valid metadata', async () => {
  const { publicJwk, signApkManifest } = createSigningPair();

  assert.equal(
    DEFAULT_APK_MANIFEST_URL,
    'https://raw.githubusercontent.com/alwaysrajshinde/PocketNook/ota-manifest/apk-manifest.json'
  );
  assert.equal(formatApkFileSize(8402887), '8.0 MB');

  const blockedTest = await fetchLatestStableApkInfo({
    manifestUrl: 'https://raw.githubusercontent.com/alwaysrajshinde/PocketNook/ota-manifest-test/apk-manifest.json',
    publicKeyJwk: publicJwk
  });
  assert.equal(blockedTest.available, false);
  assert.equal(blockedTest.reason, 'security_rejected');

  const blockedHttp = await fetchLatestStableApkInfo({
    manifestUrl: 'http://raw.githubusercontent.com/alwaysrajshinde/PocketNook/ota-manifest/apk-manifest.json',
    publicKeyJwk: publicJwk
  });
  assert.equal(blockedHttp.available, false);
  assert.equal(blockedHttp.reason, 'security_rejected');

  const notPublished = await fetchLatestStableApkInfo({
    manifestUrl: DEFAULT_APK_MANIFEST_URL,
    publicKeyJwk: publicJwk,
    fetchImpl: async () => ({ status: 404, ok: false })
  });
  assert.equal(notPublished.available, false);
  assert.equal(notPublished.reason, 'not_published');

  const valid = signApkManifest({
    schemaVersion: 1,
    appName: 'PocketNook',
    packageId: OFFICIAL_PACKAGE_ID,
    channel: 'stable',
    version: '2.4.8',
    versionCode: 20,
    downloadUrl: 'https://github.com/alwaysrajshinde/PocketNook/releases/download/v2.4.8/PocketNook-v2.4.8-release.apk',
    releaseNotes: 'Official Android production release.',
    releaseDate: '2026-11-29T12:25:00.000Z',
    minimumAndroidVersion: DEFAULT_MIN_ANDROID_VERSION,
    fileSize: 8402887,
    sha256: 'd807e618db892d6b7354f96280d6b137cea11a3a56e550e2978d4e64af3fdfe0'
  });

  const liveRes = await fetchLatestStableApkInfo({
    manifestUrl: DEFAULT_APK_MANIFEST_URL,
    publicKeyJwk: publicJwk,
    fetchImpl: async () => ({ status: 200, ok: true, json: async () => valid })
  });
  assert.equal(liveRes.available, true);
  assert.equal(liveRes.version, '2.4.8');
  assert.equal(liveRes.versionCode, 20);
  assert.equal(liveRes.formattedSize, '8.0 MB');
  assert.equal(liveRes.sha256, 'd807e618db892d6b7354f96280d6b137cea11a3a56e550e2978d4e64af3fdfe0');
});

test('siteRouter resolves clean paths and hash aliases accurately', () => {
  assert.equal(resolveRouteKey('/', ''), 'home');
  assert.equal(resolveRouteKey('/download', ''), 'download');
  assert.equal(resolveRouteKey('/features/', ''), 'features');
  assert.equal(resolveRouteKey('/privacy', ''), 'privacy');
  assert.equal(resolveRouteKey('/support', ''), 'support');
  assert.equal(resolveRouteKey('/', '#/download'), 'download');
  assert.equal(resolveRouteKey('/unknown', ''), 'home');
  assert.ok(ROUTES.download.title.includes('Download PocketNook'));
});

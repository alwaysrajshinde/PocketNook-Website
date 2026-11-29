/**
 * apkDistributionService.js
 * Secure, zero-cost Android APK distribution client for the official PocketNook Website.
 *
 * Security & Reliability Guarantees:
 * - Reads signed stable metadata ONLY from `ota-manifest/apk-manifest.json`
 * - Enforces HTTPS and rejects test releases, OTA `.zip` URLs, wrong packageId, and untrusted origins
 * - Verifies ECDSA P-256 signature (`ECDSA-P256-SHA256-P1363`) against embedded PocketNook public key
 * - Fails closed and surfaces a clear unavailable state when no stable APK release is live yet
 */

export const DEFAULT_APK_MANIFEST_URL =
  'https://raw.githubusercontent.com/alwaysrajshinde/PocketNook/ota-manifest/apk-manifest.json';

export const OFFICIAL_GITHUB_REPO = 'alwaysrajshinde/PocketNook';
export const OFFICIAL_PACKAGE_ID = 'com.pocketnook.app';
export const DEFAULT_MIN_ANDROID_VERSION = 'Android 7.0 (API 24)';

export const TRUSTED_APK_MANIFEST_ORIGINS = [
  'https://raw.githubusercontent.com/alwaysrajshinde/PocketNook/ota-manifest/'
];

export const TRUSTED_APK_DOWNLOAD_PREFIX =
  'https://github.com/alwaysrajshinde/PocketNook/releases/download/';

// Public verification JWK matching PocketNook Android production binaries (public key only).
export const APK_SIGNING_PUBLIC_KEY_JWK = {
  kty: 'EC',
  x: 'sE1CDy7tpuUkPHvZ8CvULYxKFeYN1kRJvSk0hoaQ4HQ',
  y: 'k7Ga87wmIR_4UODXQIkCqJWxmPVgduz_Nfzsqkj1D8k',
  crv: 'P-256'
};

export function normalizeApkSemver(v = '0.0.0') {
  return String(v || '0.0.0').trim().replace(/^v/i, '').split('-')[0];
}

export function buildCanonicalApkPayload(manifest = {}) {
  return [
    String(manifest.packageId || '').trim(),
    normalizeApkSemver(manifest.version),
    String(Number(manifest.versionCode || 0)),
    String(manifest.sha256 || '').toLowerCase(),
    String(manifest.downloadUrl || '').trim()
  ].join('|');
}

function base64ToUint8Array(b64) {
  const clean = String(b64 || '').replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(clean);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes;
}

function hasBlockedTestSegment(url) {
  return /(?:manifest|ota)-test(?:[/?#-]|$)|-(?:test|qa|staging)(?:[/?#-]|$)/i.test(url);
}

export function isTrustedApkManifestUrl(url, extraAllowedPrefixes = []) {
  if (!url || typeof url !== 'string') return false;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:') return false;
    if (hasBlockedTestSegment(url)) return false;
    const allowed = [...TRUSTED_APK_MANIFEST_ORIGINS, ...extraAllowedPrefixes];
    return allowed.some((prefix) => url.startsWith(prefix));
  } catch {
    return false;
  }
}

export function isTrustedStableApkDownloadUrl(url, extraAllowedPrefixes = []) {
  if (!url || typeof url !== 'string') return false;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:') return false;
    if (hasBlockedTestSegment(url)) return false;
    if (!parsed.pathname.toLowerCase().endsWith('.apk')) return false;
    const allowed = [TRUSTED_APK_DOWNLOAD_PREFIX, ...extraAllowedPrefixes];
    return allowed.some((prefix) => url.startsWith(prefix));
  } catch {
    return false;
  }
}

export async function verifyApkManifestSignature(manifest, publicKeyJwk = APK_SIGNING_PUBLIC_KEY_JWK) {
  if (!publicKeyJwk || publicKeyJwk.kty !== 'EC' || !publicKeyJwk.x || !publicKeyJwk.y) {
    return { valid: false, reason: 'APK verification public key missing or invalid.' };
  }
  if (manifest?.signatureAlgorithm !== 'ECDSA-P256-SHA256-P1363') {
    return {
      valid: false,
      reason: `Unsupported APK manifest signature algorithm (${manifest?.signatureAlgorithm || 'none'}).`
    };
  }
  if (!manifest?.signature || typeof manifest.signature !== 'string') {
    return { valid: false, reason: 'APK manifest signature is missing.' };
  }
  if (typeof crypto === 'undefined' || !crypto.subtle) {
    return { valid: false, reason: 'WebCrypto verification is unavailable.' };
  }

  try {
    const cryptoKey = await crypto.subtle.importKey(
      'jwk',
      publicKeyJwk,
      { name: 'ECDSA', namedCurve: 'P-256' },
      false,
      ['verify']
    );
    const dataBytes = new TextEncoder().encode(buildCanonicalApkPayload(manifest));
    const sigBytes = base64ToUint8Array(manifest.signature);
    const verified = await crypto.subtle.verify(
      { name: 'ECDSA', hash: 'SHA-256' },
      cryptoKey,
      sigBytes,
      dataBytes
    );
    return verified
      ? { valid: true, mode: 'ecdsa_p256_verified' }
      : { valid: false, reason: 'APK manifest signature mismatch.' };
  } catch (err) {
    return { valid: false, reason: err?.message || 'APK manifest signature verification failed.' };
  }
}

export async function validateApkManifestSecurity(manifest, {
  allowUntrustedTestOrigins = [],
  publicKeyJwk = APK_SIGNING_PUBLIC_KEY_JWK
} = {}) {
  if (!manifest || !manifest.version || !manifest.versionCode || !manifest.sha256 || !manifest.downloadUrl) {
    throw new Error('Malformed APK release metadata.');
  }
  if (manifest.packageId !== OFFICIAL_PACKAGE_ID) {
    throw new Error(`Unexpected APK package identifier: ${manifest.packageId || 'missing'}.`);
  }
  if (manifest.channel !== 'stable' || /test/i.test(String(manifest.version))) {
    throw new Error('Only approved stable releases may appear on the official download page.');
  }
  if (!/^[a-f0-9]{64}$/i.test(String(manifest.sha256))) {
    throw new Error('Invalid APK SHA-256 digest.');
  }
  if (!Number.isFinite(Number(manifest.versionCode)) || Number(manifest.versionCode) < 1) {
    throw new Error('Invalid APK versionCode.');
  }
  if (!isTrustedStableApkDownloadUrl(manifest.downloadUrl, allowUntrustedTestOrigins)) {
    throw new Error('APK download URL is missing `.apk`, points to a test release, or uses an untrusted host.');
  }

  const sigCheck = await verifyApkManifestSignature(manifest, publicKeyJwk);
  if (!sigCheck.valid) {
    throw new Error(sigCheck.reason || 'APK manifest cryptographic verification failed.');
  }

  return sigCheck;
}

export function formatApkFileSize(bytes = 0) {
  const num = Number(bytes || 0);
  if (!Number.isFinite(num) || num <= 0) return 'Unknown size';
  const mb = num / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  const kb = Math.max(1, Math.round(num / 1024));
  return `${kb} KB`;
}

export function formatApkReleaseDate(isoDate = '') {
  if (!isoDate) return 'Pending stable release';
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return String(isoDate);
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

export async function fetchLatestStableApkInfo({
  manifestUrl = DEFAULT_APK_MANIFEST_URL,
  allowUntrustedTestOrigins = [],
  publicKeyJwk = APK_SIGNING_PUBLIC_KEY_JWK,
  fetchImpl = typeof fetch !== 'undefined' ? fetch : null
} = {}) {
  if (!isTrustedApkManifestUrl(manifestUrl, allowUntrustedTestOrigins)) {
    return {
      available: false,
      reason: 'security_rejected',
      message: 'Blocked untrusted APK manifest URL.'
    };
  }
  if (typeof fetchImpl !== 'function') {
    return {
      available: false,
      reason: 'network_error',
      message: 'Network client unavailable in this environment.'
    };
  }

  try {
    const res = await fetchImpl(`${manifestUrl}${manifestUrl.includes('?') ? '&' : '?'}t=${Date.now()}`, {
      cache: 'no-store'
    });
    if (res.status === 404) {
      return {
        available: false,
        reason: 'not_published',
        message: 'The public GitHub Release for PocketNook Android is being finalized. Check back shortly for the verified APK download.'
      };
    }
    if (!res.ok) {
      return {
        available: false,
        reason: 'network_error',
        message: `Unable to load APK release info right now (HTTP ${res.status}).`
      };
    }

    const raw = await res.json();
    const sigCheck = await validateApkManifestSecurity(raw, {
      allowUntrustedTestOrigins,
      publicKeyJwk
    });

    return {
      available: true,
      verified: true,
      verificationMode: sigCheck.mode,
      appName: raw.appName || 'PocketNook',
      packageId: raw.packageId,
      version: normalizeApkSemver(raw.version),
      versionCode: Number(raw.versionCode),
      downloadUrl: raw.downloadUrl,
      releaseNotes: String(raw.releaseNotes || 'Latest stable Android release.'),
      releaseDate: raw.releaseDate || '',
      formattedDate: formatApkReleaseDate(raw.releaseDate),
      minimumAndroidVersion: raw.minimumAndroidVersion || DEFAULT_MIN_ANDROID_VERSION,
      fileSize: Number(raw.fileSize || 0),
      formattedSize: formatApkFileSize(raw.fileSize),
      sha256: String(raw.sha256).toLowerCase()
    };
  } catch (err) {
    const msg = err?.message || 'Could not verify Android APK release metadata.';
    const isSecurity = /Malformed|package|stable|SHA-256|versionCode|download URL|signature|Algorithm/i.test(msg);
    return {
      available: false,
      reason: isSecurity ? 'security_rejected' : 'network_error',
      message: msg
    };
  }
}

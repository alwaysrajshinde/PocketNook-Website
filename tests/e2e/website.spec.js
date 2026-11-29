// @ts-check
import { test, expect } from '@playwright/test';

const MOCK_PROD_SHA256 = 'd807e618db892d6b7354f96280d6b137cea11a3a56e550e2978d4e64af3fdfe0';

test.describe('PocketNook Website — Navigation, APK Distribution, Security & Accessibility', () => {
  test('Navigation across Home, Download, Features, Privacy, Support & SEO metadata', async ({ page, isMobile }) => {
    await page.route('**/ota-manifest/apk-manifest.json**', async (route) => {
      await route.fulfill({ status: 404, body: 'Not Found' });
    });

    await page.goto('/');
    await expect(page.locator('[data-testid="home-page"]')).toBeVisible();
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page).toHaveTitle(/PocketNook/i);
    await expect(page.locator('[data-testid="hero-web-app-btn"]')).toHaveAttribute('href', 'https://alwaysrajshinde.github.io/PocketNook/');
    await expect(page.locator('header img[src="/icon.svg"]')).toBeVisible();
    const logoLoaded = await page.locator('header img[src="/icon.svg"]').evaluate((img) => img.complete && img.naturalWidth > 0);
    expect(logoLoaded).toBe(true);

    // Interactive PocketNook speed-chip + Airplane Mode offline demo
    await expect(page.locator('[data-testid="demo-total-spend"]')).toContainText('18,420');
    await page.locator('[data-testid="demo-offline-toggle"]').click();
    await expect(page.locator('[data-testid="demo-offline-toggle"]')).toContainText('Airplane Mode');
    await page.locator('[data-testid="demo-chip-coffee"]').click();
    await expect(page.locator('[data-testid="demo-total-spend"]')).toContainText('18,570');
    await expect(page.locator('[data-testid="demo-offline-toggle"]')).toContainText('1 queued');
    await page.locator('[data-testid="demo-offline-toggle"]').click();
    await expect(page.locator('[data-testid="demo-offline-toggle"]')).toContainText('Online · Synced');

    // Interactive Feature Stage switches live preview
    await page.locator('[data-testid="feature-tab-reports"]').click();
    await expect(page.locator('[data-testid="feature-stage-preview"]')).toContainText('.XLSX');

    // Check accessible landmarks & pinch-to-zoom viewport meta
    await expect(page.locator('header')).toHaveCount(1);
    await expect(page.locator('main#main-content')).toHaveCount(1);
    await expect(page.locator('footer')).toHaveCount(1);
    const viewportMeta = await page.locator('meta[name="viewport"]').getAttribute('content');
    expect(viewportMeta).not.toContain('user-scalable=no');

    // Zero horizontal overflow
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    expect(overflow).toBe(false);

    const navigateViaMenu = async (key) => {
      if (isMobile) {
        await page.locator('[data-testid="mobile-menu-toggle"]').click();
        await page.locator(`[data-testid="mobile-nav-${key}"]`).click();
      } else {
        await page.locator(`[data-testid="nav-${key}"]`).click();
      }
    };

    await navigateViaMenu('features');
    await expect(page.locator('[data-testid="features-page"]')).toBeVisible();
    await expect(page).toHaveTitle(/Features/i);
    await expect(page.locator('text=Google Sign-In & Cloud Backup')).toBeVisible();

    await navigateViaMenu('privacy');
    await expect(page.locator('[data-testid="privacy-page"]')).toBeVisible();
    await expect(page).toHaveTitle(/Privacy Policy/i);
    await expect(page.locator('text=2. Google Sign-In & Cloud Sync')).toBeVisible();
    await expect(page.locator('text=/Google Sheets/i')).toHaveCount(0);

    await navigateViaMenu('support');
    await expect(page.locator('[data-testid="support-page"]')).toBeVisible();
    await expect(page).toHaveTitle(/Support/i);
    await expect(page.locator('text=How PocketNook Updates Work')).toBeVisible();

    // FAQ accordion accessibility state toggle
    const secondFaq = page.locator('button:has-text("Why did Android warn about installing from an unknown source?")');
    await expect(secondFaq).toHaveAttribute('aria-expanded', 'false');
    await secondFaq.click();
    await expect(secondFaq).toHaveAttribute('aria-expanded', 'true');
  });

  test('Download page fails closed on 404 missing release & excludes test-channel/zip manifests', async ({ page }) => {
    // 1. Missing release (404)
    await page.route('**/ota-manifest/apk-manifest.json**', async (route) => {
      await route.fulfill({ status: 404, body: 'Not Found' });
    });

    await page.goto('/download');
    await expect(page.locator('[data-testid="apk-download-page"]')).toBeVisible();
    await expect(page.locator('[data-testid="apk-unavailable-notice"]')).toBeVisible();
    await expect(page.locator('[data-testid="download-apk-disabled-btn"]')).toBeDisabled();
    await expect(page.locator('[data-testid="download-apk-btn"]')).toHaveCount(0);

    // 2. Test-channel / .zip injection attempt must be rejected
    await page.unroute('**/ota-manifest/apk-manifest.json**');
    await page.route('**/ota-manifest/apk-manifest.json**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          schemaVersion: 1,
          appName: 'PocketNook',
          packageId: 'com.pocketnook.app',
          channel: 'test',
          version: '2.4.7-ota-test',
          versionCode: 9,
          downloadUrl: 'https://github.com/alwaysrajshinde/PocketNook/releases/download/v2.4.7-ota-test/pocketnook-web-v2.4.7.zip',
          releaseNotes: 'Test leak attempt',
          releaseDate: '2026-11-28T18:15:00.000Z',
          minimumAndroidVersion: 'Android 7.0 (API 24)',
          fileSize: 950000,
          sha256: 'b'.repeat(64),
          signatureAlgorithm: 'ECDSA-P256-SHA256-P1363',
          signature: 'invalid'
        })
      });
    });

    await page.goto('/#/download');
    await expect(page.locator('[data-testid="apk-unavailable-notice"]')).toBeVisible();
    await expect(page.locator('[data-testid="download-apk-btn"]')).toHaveCount(0);
    await expect(page.locator('text=Test leak attempt')).toHaveCount(0);
  });

  test('Verified production APK manifest renders v2.4.8 metadata, SHA-256, and download link', async ({ page }) => {
    // Test-only WebCrypto verify stub in browser init script to exercise full verified UI rendering without exposing prod private keys
    await page.addInitScript(() => {
      const origImportKey = window.crypto.subtle.importKey.bind(window.crypto.subtle);
      const origVerify = window.crypto.subtle.verify.bind(window.crypto.subtle);
      window.crypto.subtle.importKey = async (format, keyData, algo, extractable, usages) => {
        if (format === 'jwk' && keyData?.x === 'sE1CDy7tpuUkPHvZ8CvULYxKFeYN1kRJvSk0hoaQ4HQ') {
          return { __testMockVerifiedKey: true };
        }
        return origImportKey(format, keyData, algo, extractable, usages);
      };
      window.crypto.subtle.verify = async (algo, key, sig, data) => {
        if (key && key.__testMockVerifiedKey && btoa(String.fromCharCode(...new Uint8Array(sig))) === 'dGVzdC1zaWc=') {
          return true;
        }
        return origVerify(algo, key, sig, data);
      };
    });

    await page.route('**/ota-manifest/apk-manifest.json**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          schemaVersion: 1,
          appName: 'PocketNook',
          packageId: 'com.pocketnook.app',
          channel: 'stable',
          version: '2.4.8',
          versionCode: 20,
          downloadUrl: 'https://github.com/alwaysrajshinde/PocketNook/releases/download/v2.4.8/PocketNook-v2.4.8-release.apk',
          releaseNotes: 'Production Android release with verified cold-launch OTA updates.',
          releaseDate: '2026-11-29T12:25:00.000Z',
          minimumAndroidVersion: 'Android 7.0 (API 24)',
          fileSize: 8402887,
          sha256: MOCK_PROD_SHA256,
          signatureAlgorithm: 'ECDSA-P256-SHA256-P1363',
          signature: 'dGVzdC1zaWc='
        })
      });
    });

    await page.goto('/download');
    const dlBtn = page.locator('[data-testid="download-apk-btn"]');
    await expect(dlBtn).toBeVisible();
    await expect(dlBtn).toHaveAttribute(
      'href',
      'https://github.com/alwaysrajshinde/PocketNook/releases/download/v2.4.8/PocketNook-v2.4.8-release.apk'
    );
    await expect(dlBtn).toHaveAttribute('download', 'PocketNook-v2.4.8-release.apk');
    await expect(page.locator('[data-testid="apk-version-value"]')).toContainText('v2.4.8');
    await expect(page.locator('[data-testid="apk-filesize-value"]')).toContainText('8.0 MB');
    await expect(page.locator('[data-testid="apk-min-android-value"]')).toContainText('Android 7.0 or newer');
    await expect(page.locator('[data-testid="apk-release-notes"]')).toContainText('verified cold-launch OTA');
    await expect(page.locator('[data-testid="download-open-web-app"]')).toHaveAttribute('href', 'https://alwaysrajshinde.github.io/PocketNook/');
    await expect(page.locator('text=Get-FileHash')).toHaveCount(0);

    // Desktop-to-phone offline QR code generator
    await page.locator('[data-testid="toggle-phone-qr-btn"]').click();
    await expect(page.locator('[data-testid="apk-qr-svg"]')).toBeVisible();

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    expect(overflow).toBe(false);
  });
});

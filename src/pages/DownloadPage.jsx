import React, { useState } from 'react';
import {
  Download,
  AlertCircle,
  RefreshCw,
  ArrowUpRight,
  Globe,
  ShieldCheck,
  QrCode
} from 'lucide-react';
import { WEB_APP_URL } from '../data/siteContent';
import BrandLogo from '../components/BrandLogo';
import QrCodeSvg from '../components/QrCodeSvg';
import UpdateArchitectureSection from '../components/UpdateArchitectureSection';

const MAINSTREAM_INSTALL_STEPS = [
  {
    step: '1',
    title: 'Download the APK file',
    desc: 'Tap Download for Android and wait a few seconds for the installer file to save on your phone.'
  },
  {
    step: '2',
    title: 'Allow install once if prompted',
    desc: 'Open the downloaded file. If Android asks, turn on "Allow from this source" in Settings to continue.'
  },
  {
    step: '3',
    title: 'Tap Install or Update',
    desc: 'Install directly without deleting your existing PocketNook app—your saved expenses stay right where they are.'
  }
];

function formatCompatibility(rawMin = '') {
  if (!rawMin || /Android 7\.0/i.test(rawMin)) {
    return 'Android 7.0 or newer';
  }
  return rawMin;
}

export default function DownloadPage({ apkState, onRetry }) {
  const [showQr, setShowQr] = useState(false);
  const info = apkState.info;
  const isAvailable = Boolean(!apkState.loading && info?.available);
  const apkFileName = isAvailable
    ? `PocketNook-v${info.version}-release.apk`
    : 'PocketNook-vX.Y.Z-release.apk';
  const qrTargetUrl = isAvailable
    ? info.downloadUrl
    : typeof window !== 'undefined'
      ? window.location.href
      : '';

  return (
    <div data-testid="apk-download-page" className="space-y-14 sm:space-y-16">
      {/* Page Header */}
      <section className="space-y-3.5 max-w-3xl">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-950 dark:text-white leading-[1.08]">
          Download PocketNook
        </h1>
        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
          Install PocketNook on your Android phone for fast offline expense tracking, or open it directly in any web browser with zero installation needed.
        </p>
      </section>

      {/* Mainstream 2-Platform Download Grid (Android + Web) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch">
        {/* Android Card */}
        <article className="rounded-2xl border border-zinc-200 dark:border-white/10 border-t-2 border-t-[#6C47FF] bg-[var(--bg-card)] p-7 sm:p-9 flex flex-col justify-between gap-7 shadow-sm shadow-[#6C47FF]/5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <BrandLogo size={52} />
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white">
                    PocketNook for Android
                  </h2>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    Direct APK installer
                  </p>
                </div>
              </div>
              {isAvailable && (
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                  <ShieldCheck size={14} />
                  <span>v{info.version}</span>
                </span>
              )}
            </div>

            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Full offline support, quick daily expense entry, visual spending reports, and instant Excel exports on Android phones and tablets.
            </p>
          </div>

          <div className="space-y-5">
            {apkState.loading ? (
              <div
                data-testid="apk-loading-state"
                className="w-full py-4 px-6 rounded-xl bg-zinc-100 dark:bg-white/5 text-zinc-600 dark:text-zinc-300 text-sm font-semibold flex items-center justify-center gap-2"
              >
                <RefreshCw size={16} className="animate-spin" />
                <span>Checking latest Android release...</span>
              </div>
            ) : isAvailable ? (
              <a
                href={info.downloadUrl}
                download={apkFileName}
                rel="noopener noreferrer"
                data-testid="download-apk-btn"
                className="w-full py-4 px-6 rounded-xl bg-[#6C47FF] hover:bg-[#5B27DC] text-white font-semibold text-base flex items-center justify-center gap-2.5 transition-colors"
              >
                <Download size={18} />
                <span>Download for Android ({info.formattedSize})</span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                data-testid="download-apk-disabled-btn"
                className="w-full py-4 px-6 rounded-xl bg-zinc-100 dark:bg-white/10 text-zinc-400 dark:text-zinc-500 font-semibold text-base flex items-center justify-center gap-2.5 cursor-not-allowed"
              >
                <AlertCircle size={18} />
                <span>Android Download Unavailable</span>
              </button>
            )}

            {!apkState.loading && !isAvailable && (
              <div
                role="status"
                data-testid="apk-unavailable-notice"
                className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-900 dark:text-amber-200 text-sm flex items-center justify-between gap-3"
              >
                <p className="leading-relaxed">{info?.message}</p>
                <button
                  type="button"
                  onClick={onRetry}
                  className="px-3.5 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-semibold text-xs shrink-0 cursor-pointer"
                >
                  Retry
                </button>
              </div>
            )}

            <dl className="grid grid-cols-2 gap-y-3 gap-x-6 pt-5 border-t border-zinc-200/80 dark:border-white/10 text-sm">
              <div>
                <dt className="text-xs text-zinc-500 dark:text-zinc-400">Version</dt>
                <dd data-testid="apk-version-value" className="font-semibold text-zinc-900 dark:text-white mt-0.5 tabular-nums">
                  {isAvailable ? `v${info.version}` : 'Pending release'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500 dark:text-zinc-400">Requires</dt>
                <dd data-testid="apk-min-android-value" className="font-semibold text-zinc-900 dark:text-white mt-0.5">
                  {formatCompatibility(info?.minimumAndroidVersion)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500 dark:text-zinc-400">File Size</dt>
                <dd data-testid="apk-filesize-value" className="font-semibold text-zinc-900 dark:text-white mt-0.5 tabular-nums">
                  {isAvailable ? info.formattedSize : '—'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500 dark:text-zinc-400">Updated</dt>
                <dd data-testid="apk-releasedate-value" className="font-semibold text-zinc-900 dark:text-white mt-0.5">
                  {isAvailable ? info.formattedDate : '—'}
                </dd>
              </div>
            </dl>

            {isAvailable && (
              <div className="pt-1">
                <button
                  type="button"
                  data-testid="toggle-phone-qr-btn"
                  aria-expanded={showQr}
                  onClick={() => setShowQr((prev) => !prev)}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#6C47FF] dark:text-[#A78BFA] hover:underline cursor-pointer"
                >
                  <QrCode size={15} />
                  <span>{showQr ? 'Hide phone QR code' : 'On desktop? Scan QR to download on your phone'}</span>
                </button>

                {showQr && (
                  <div className="mt-3 p-4 rounded-xl border border-zinc-200 dark:border-white/10 bg-[var(--bg-subtle)] flex items-center gap-4">
                    <QrCodeSvg value={qrTargetUrl} size={112} label="QR code for PocketNook Android APK download" />
                    <div className="space-y-1 text-xs sm:text-sm">
                      <div className="font-semibold text-zinc-950 dark:text-white">Scan with your Android camera</div>
                      <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        Opens the verified v{info.version} APK download directly on your phone.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </article>

        {/* Web App Card */}
        <article className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-[var(--bg-subtle)] p-7 sm:p-9 flex flex-col justify-between gap-7">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="w-[52px] h-[52px] rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#09090b] text-zinc-800 dark:text-zinc-200 flex items-center justify-center shrink-0">
                  <Globe size={24} />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white">
                    PocketNook Web App
                  </h2>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    Works on Desktop, iOS &amp; Android
                  </p>
                </div>
              </div>
              <span className="text-xs sm:text-sm font-medium px-3 py-1 rounded-full border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/5 text-zinc-600 dark:text-zinc-300">
                No install needed
              </span>
            </div>

            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Open PocketNook directly in Chrome, Edge, Safari, or Firefox on Windows, macOS, Linux, or iOS. Great for reviewing charts on a larger screen or exporting reports.
            </p>
          </div>

          <div className="space-y-5">
            <a
              href={WEB_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="download-open-web-app"
              className="w-full py-4 px-6 rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-white/5 hover:bg-zinc-50 dark:hover:bg-white/10 text-zinc-900 dark:text-white font-semibold text-base flex items-center justify-center gap-2.5 transition-colors"
            >
              <span>Open Web App</span>
              <ArrowUpRight size={18} />
            </a>

            <dl className="grid grid-cols-2 gap-y-3 gap-x-6 pt-5 border-t border-zinc-200/80 dark:border-white/10 text-sm">
              <div>
                <dt className="text-xs text-zinc-500 dark:text-zinc-400">Browsers</dt>
                <dd className="font-semibold text-zinc-900 dark:text-white mt-0.5">Chrome, Safari, Edge</dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500 dark:text-zinc-400">Offline Mode</dt>
                <dd className="font-semibold text-zinc-900 dark:text-white mt-0.5">Supported</dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500 dark:text-zinc-400">Cost</dt>
                <dd className="font-semibold text-zinc-900 dark:text-white mt-0.5">Free</dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500 dark:text-zinc-400">Data Export</dt>
                <dd className="font-semibold text-zinc-900 dark:text-white mt-0.5">Excel, CSV &amp; JSON</dd>
              </div>
            </dl>
          </div>
        </article>
      </section>

      {/* What's New Strip */}
      <section className="border-y border-zinc-200 dark:border-white/10 py-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 sm:gap-10">
        <h2 className="text-base sm:text-lg font-semibold text-zinc-950 dark:text-white shrink-0">
          {isAvailable ? `What's new in v${info.version}` : 'Release notes'}
        </h2>
        <p data-testid="apk-release-notes" className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed flex-1">
          {isAvailable
            ? info.releaseNotes
            : 'Release highlights will appear once the latest Android build is published.'}
        </p>
      </section>

      {/* Clean 3-Step Install Guide */}
      <section aria-labelledby="install-steps-heading" className="space-y-5">
        <h2 id="install-steps-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
          How to install on Android
        </h2>

        <ol className="grid grid-cols-1 md:grid-cols-3 border border-zinc-200 dark:border-white/10 rounded-2xl divide-y md:divide-y-0 md:divide-x divide-zinc-200 dark:divide-white/10 bg-[var(--bg-card)] overflow-hidden">
          {MAINSTREAM_INSTALL_STEPS.map((item) => (
            <li key={item.step} className="p-6 sm:p-8 space-y-2.5">
              <span className="font-mono text-xs sm:text-sm text-[#6C47FF] dark:text-[#A78BFA] font-semibold block">
                Step 0{item.step}
              </span>
              <h3 className="text-base sm:text-lg font-semibold text-zinc-950 dark:text-white">{item.title}</h3>
              <p className="text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400 leading-relaxed">{item.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <UpdateArchitectureSection id="download-updates" />
    </div>
  );
}

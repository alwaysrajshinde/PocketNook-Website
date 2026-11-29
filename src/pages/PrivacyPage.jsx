import React from 'react';
import { ExternalLink, Mail } from 'lucide-react';
import { SUPPORT_EMAIL } from '../data/siteContent';

export default function PrivacyPage() {
  return (
    <div data-testid="privacy-page" className="space-y-10">
      <header className="border-b border-zinc-200 dark:border-white/10 pb-8 space-y-3">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#6C47FF] dark:text-[#A78BFA]">
          Privacy Policy
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-zinc-950 dark:text-white tracking-tight leading-[1.08]">
          How PocketNook Handles Your Data
        </h1>
        <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400">
          Application: <span className="font-mono">com.pocketnook.app</span> · Developer: Raj Shinde · Contact:{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="text-zinc-900 dark:text-white underline underline-offset-2 font-medium">
            {SUPPORT_EMAIL}
          </a>
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Summary Rail (fills desktop space cleanly like mainstream fintech legal pages) */}
        <aside className="lg:col-span-4 rounded-2xl border border-zinc-200 dark:border-white/10 bg-[var(--bg-subtle)] p-6 space-y-4 lg:sticky lg:top-24">
          <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900 dark:text-white">
            At a glance
          </h2>
          <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-300">
            <li>• Expense entries stay on your device for offline use.</li>
            <li>• Zero third-party ads or data broker sharing.</li>
            <li>• Website collects zero tracking analytics cookies.</li>
            <li>• Export your entire ledger anytime as Excel, CSV, or JSON.</li>
          </ul>
          <div className="pt-3 border-t border-zinc-200 dark:border-white/10 text-sm text-zinc-600 dark:text-zinc-400">
            Questions?{' '}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="text-[#6C47FF] dark:text-[#A78BFA] font-semibold underline underline-offset-2">
              Email {SUPPORT_EMAIL}
            </a>
          </div>
        </aside>

        {/* Right Detailed Policy Body */}
        <article className="lg:col-span-8 space-y-8 text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white">
              1. Local On-Device Storage
            </h2>
            <p>
              Whether you use the Android app or the PocketNook Web App, your expense entries (amounts, dates, descriptions, categories, payment methods, and budget settings) are stored directly on your device so the app continues working offline without relying on constant internet access.
            </p>
            <p>
              PocketNook contains zero third-party advertising networks and does not sell or rent user expense records to brokers or marketers.
            </p>
          </section>

          <section className="space-y-3.5 p-6 rounded-2xl border border-zinc-200 dark:border-white/10 bg-[var(--bg-subtle)]">
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white">
              2. Google Sign-In &amp; Cloud Sync
            </h2>
            <p>
              When you choose to sign in with Google in PocketNook, the app requests only standard identity scopes:
            </p>
            <ul className="space-y-2.5 list-disc pl-5 text-sm sm:text-base">
              <li>
                <strong>Identity scopes (<code className="font-mono text-xs sm:text-sm">openid</code>, <code className="font-mono text-xs sm:text-sm">userinfo.email</code>, <code className="font-mono text-xs sm:text-sm">userinfo.profile</code>):</strong> Used to authenticate your account, isolate your personal ledger, and optionally sync records across your devices via Cloud Firestore.
              </li>
              <li>
                <strong>Account control:</strong> You can export your records anytime or delete your account and associated cloud records directly from Settings.
              </li>
            </ul>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 pt-1">
              PocketNook&apos;s handling of Google API user data adheres to the{' '}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#6C47FF] dark:text-[#A78BFA] underline font-medium inline-flex items-center gap-1"
              >
                <span>Google API Services User Data Policy</span>
                <ExternalLink size={12} />
              </a>
              . Google user data is never sold or used to train generalized AI/ML models.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white">
              3. Website &amp; APK Release Checks
            </h2>
            <ul className="space-y-2.5 list-disc pl-5">
              <li>This website is a static Cloudflare Pages frontend and does not track user analytics profiles or embed advertising cookies.</li>
              <li>Your chosen Light/Dark display preference is saved locally in your browser&apos;s <code className="font-mono text-xs sm:text-sm">localStorage</code>.</li>
              <li>Opening the Download page fetches signed public release metadata (<code className="font-mono text-xs sm:text-sm">apk-manifest.json</code>) over HTTPS from <code className="font-mono text-xs sm:text-sm">raw.githubusercontent.com</code>, and APK downloads come directly from official <code className="font-mono text-xs sm:text-sm">github.com</code> Releases.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white">
              4. Data Export &amp; Erasure
            </h2>
            <p>
              You can export your ledger from PocketNook to Excel (<code className="font-mono text-xs sm:text-sm">.xlsx</code>), CSV, or JSON at any time, clear local app storage on your device, or contact the maintainer for help removing synced data.
            </p>
          </section>

          <footer className="border-t border-zinc-200 dark:border-white/10 pt-6 text-sm text-zinc-600 dark:text-zinc-400 flex items-center gap-2">
            <Mail size={16} className="shrink-0" />
            <span>
              Privacy questions:{' '}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="text-zinc-900 dark:text-white font-semibold underline underline-offset-2">
                {SUPPORT_EMAIL}
              </a>
            </span>
          </footer>
        </article>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { ChevronDown, ExternalLink, Mail, Terminal } from 'lucide-react';
import {
  GITHUB_ISSUES_URL,
  GITHUB_RELEASES_URL,
  SUPPORT_EMAIL,
  SUPPORT_FAQS
} from '../data/siteContent';
import UpdateArchitectureSection from '../components/UpdateArchitectureSection';

export default function SupportPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  return (
    <div data-testid="support-page" className="space-y-12">
      <header className="space-y-5 border-b border-zinc-200 dark:border-white/10 pb-10">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#6C47FF] dark:text-[#A78BFA]">
          Support
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-950 dark:text-white leading-[1.08]">
          Installation, Update &amp; Sync Help
        </h1>
        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
          Direct support channels and troubleshooting answers for Android APK installation, app updates, and offline/cloud sync.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 max-w-3xl text-sm">
          <a
            href={`mailto:${SUPPORT_EMAIL}?subject=PocketNook%20Support%20Request`}
            className="p-5 rounded-xl border border-zinc-200 dark:border-white/10 bg-[var(--bg-subtle)] hover:border-[#6C47FF] flex items-center justify-between gap-3 transition-colors"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <Mail size={19} className="text-[#6C47FF] dark:text-[#A78BFA] shrink-0" />
              <div className="min-w-0">
                <div className="font-semibold text-base text-zinc-950 dark:text-white">Email Maintainer</div>
                <div className="text-sm text-zinc-500 dark:text-zinc-400 truncate">{SUPPORT_EMAIL}</div>
              </div>
            </div>
            <ExternalLink size={16} className="text-zinc-400 shrink-0" />
          </a>

          <a
            href={GITHUB_ISSUES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 rounded-xl border border-zinc-200 dark:border-white/10 bg-[var(--bg-subtle)] hover:border-[#6C47FF] flex items-center justify-between gap-3 transition-colors"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <Terminal size={19} className="text-[#6C47FF] dark:text-[#A78BFA] shrink-0" />
              <div className="min-w-0">
                <div className="font-semibold text-base text-zinc-950 dark:text-white">Report an App Bug</div>
                <div className="text-sm text-zinc-500 dark:text-zinc-400 truncate">GitHub Issues · PocketNook</div>
              </div>
            </div>
            <ExternalLink size={16} className="text-zinc-400 shrink-0" />
          </a>
        </div>
      </header>

      <UpdateArchitectureSection id="support-updates" />

      <section className="space-y-5">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Troubleshooting &amp; Common Questions
          </h2>
          <a
            href={GITHUB_RELEASES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-[#6C47FF] dark:text-[#A78BFA] hover:underline inline-flex items-center gap-1"
          >
            <span>All GitHub Releases</span>
            <ExternalLink size={14} />
          </a>
        </div>

        <div className="divide-y divide-zinc-200 dark:divide-white/10 border-y border-zinc-200 dark:border-white/10">
          {SUPPORT_FAQS.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            const panelId = `support-faq-panel-${idx}`;
            return (
              <div key={item.q} className="py-4 sm:py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-base sm:text-lg font-semibold text-zinc-950 dark:text-white">
                    {item.q}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-zinc-400 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && (
                  <p id={panelId} className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed pt-2.5 max-w-4xl">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

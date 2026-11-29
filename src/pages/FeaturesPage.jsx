import React from 'react';
import { Check, Download, ArrowUpRight } from 'lucide-react';
import { CORE_FEATURES, WEB_APP_URL } from '../data/siteContent';
import { ROUTES } from '../services/siteRouter';

export default function FeaturesPage({ onNavigate }) {
  return (
    <div data-testid="features-page" className="space-y-12">
      <header className="space-y-3.5 border-b border-zinc-200 dark:border-white/10 pb-8">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#6C47FF] dark:text-[#A78BFA]">
          Features · Android &amp; Web
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-950 dark:text-white leading-[1.08]">
          Focused tools for daily personal finance
        </h1>
        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
          Use PocketNook natively on Android or directly from your desktop or mobile browser. Every workflow prioritizes fast entry, offline reliability, and portable user-owned records.
        </p>
      </header>

      <div className="divide-y divide-zinc-200 dark:divide-white/10 border-b border-zinc-200 dark:border-white/10">
        {CORE_FEATURES.map((feat, idx) => (
          <section
            key={feat.id}
            id={feat.id}
            aria-labelledby={`feat-heading-${feat.id}`}
            className="py-8 sm:py-10 first:pt-2 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-10"
          >
            <div className="md:col-span-5 space-y-2">
              <span className="font-mono text-sm text-zinc-400 dark:text-zinc-500">
                0{idx + 1}
              </span>
              <h2
                id={`feat-heading-${feat.id}`}
                className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white"
              >
                {feat.title}
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {feat.summary}
              </p>
            </div>

            <ul className="md:col-span-7 space-y-3 text-sm sm:text-base text-zinc-700 dark:text-zinc-300">
              {feat.details.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <Check size={18} className="text-[#6C47FF] dark:text-[#A78BFA] shrink-0 mt-1" />
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-[var(--bg-subtle)] p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="space-y-1.5">
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white">
            Start using PocketNook on Android or Web
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
            Download the Android app or open PocketNook directly in your browser.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3.5 shrink-0">
          <a
            href={WEB_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3.5 rounded-xl border border-zinc-200 dark:border-white/15 hover:bg-white dark:hover:bg-white/5 text-zinc-800 dark:text-zinc-200 font-semibold text-sm sm:text-base inline-flex items-center gap-2 transition-colors"
          >
            <span>Open Web App</span>
            <ArrowUpRight size={16} />
          </a>
          <a
            href={ROUTES.download.path}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('download');
            }}
            data-testid="features-download-cta"
            className="px-6 py-3.5 rounded-xl bg-[#6C47FF] hover:bg-[#5B27DC] text-white font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Download size={17} />
            <span>Open Download Page</span>
          </a>
        </div>
      </section>
    </div>
  );
}

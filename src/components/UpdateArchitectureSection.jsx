import React from 'react';
import { UPDATE_MODEL_LAYERS } from '../data/siteContent';

export default function UpdateArchitectureSection({ id = 'updates' }) {
  return (
    <section
      id={id}
      aria-labelledby="update-architecture-heading"
      className="border-t border-zinc-200 dark:border-white/10 pt-10 sm:pt-12 space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
        <div>
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#6C47FF] dark:text-[#A78BFA]">
            App Updates
          </p>
          <h2
            id="update-architecture-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white mt-1"
          >
            How PocketNook updates work
          </h2>
        </div>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-xl">
          Compatible app fixes update automatically in the background; major native Android changes require installing a new APK.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 border border-zinc-200 dark:border-white/10 rounded-2xl divide-y md:divide-y-0 md:divide-x divide-zinc-200 dark:divide-white/10 bg-[var(--bg-card)] overflow-hidden">
        {UPDATE_MODEL_LAYERS.map((item, index) => (
          <article key={item.layer} className="p-6 sm:p-8 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs sm:text-sm text-zinc-400 dark:text-zinc-500">
                0{index + 1} · {item.layer}
              </span>
              <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 border border-zinc-200/80 dark:border-white/10">
                {item.badge}
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-zinc-950 dark:text-white leading-snug">
              {item.title}
            </h3>
            <p className="text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {item.body}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

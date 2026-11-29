import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Plane,
  RotateCcw,
  Smartphone,
  Wifi,
  Globe
} from 'lucide-react';
import { CORE_FEATURES, WEB_APP_URL } from '../data/siteContent';
import { ROUTES } from '../services/siteRouter';
import BrandLogo from '../components/BrandLogo';
import UpdateArchitectureSection from '../components/UpdateArchitectureSection';

const INITIAL_ENTRIES = [
  { id: 'metro', label: 'Metro Card Top-up', category: 'Travel', mode: 'UPI', amount: 120 },
  { id: 'groceries', label: 'Fresh Market Groceries', category: 'Food', mode: 'Cash', amount: 640 },
  { id: 'fiber', label: 'Fiber Broadband', category: 'Utilities', mode: 'Card', amount: 799 }
];

const QUICK_CHIPS = [
  { label: 'Coffee', category: 'Food', amount: 150 },
  { label: 'Auto / Cab', category: 'Travel', amount: 90 },
  { label: 'Lunch', category: 'Food', amount: 240 }
];

const PHONE_THEMES = [
  { id: 'violet', name: 'Dark Violet', cardBg: 'bg-[#120e24]', accent: '#8b5cf6', dot: '#6C47FF', glow: 'shadow-[#6C47FF]/20' },
  { id: 'emerald', name: 'Emerald', cardBg: 'bg-[#062018]', accent: '#10b981', dot: '#10B981', glow: 'shadow-emerald-500/20' },
  { id: 'ocean', name: 'Ocean Blue', cardBg: 'bg-[#0b1b33]', accent: '#0ea5e9', dot: '#0EA5E9', glow: 'shadow-sky-500/20' },
  { id: 'midnight', name: 'Midnight', cardBg: 'bg-[#090d16]', accent: '#6366f1', dot: '#6366F1', glow: 'shadow-indigo-500/20' }
];

const BASE_MONTH_TOTAL = 18420;
const MONTHLY_BUDGET = 25000;

function FeatureStagePreview({ featureId }) {
  if (featureId === 'expense-tracking') {
    return (
      <div className="space-y-4">
        <div className="text-xs font-mono uppercase tracking-wider text-zinc-400">3-Second Entry Flow</div>
        <div className="p-4 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#09090b] space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-zinc-900 dark:text-white">Amount</span>
            <span className="font-mono text-2xl font-bold text-[#6C47FF] dark:text-[#A78BFA] tabular-nums">₹240</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {['Food', 'Travel', 'Groceries', 'Bills'].map((cat, i) => (
              <span
                key={cat}
                className={`px-3 py-1 rounded-lg text-xs font-medium ${
                  i === 0
                    ? 'bg-[#6C47FF] text-white'
                    : 'bg-zinc-100 dark:bg-white/5 text-zinc-600 dark:text-zinc-300'
                }`}
              >
                {cat}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-zinc-100 dark:border-white/5 text-xs text-zinc-500 dark:text-zinc-400">
            <span>Payment mode: UPI</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-medium">Saved in 1 tap</span>
          </div>
        </div>
      </div>
    );
  }

  if (featureId === 'categories') {
    return (
      <div className="space-y-4">
        <div className="text-xs font-mono uppercase tracking-wider text-zinc-400">Category Budget Pace</div>
        <div className="space-y-3">
          {[
            { name: 'Food & Dining', used: 6800, cap: 9000, pct: 76, bar: 'bg-[#6C47FF]' },
            { name: 'Commute & Travel', used: 3100, cap: 5000, pct: 62, bar: 'bg-emerald-500' },
            { name: 'Bills & Utilities', used: 4200, cap: 5000, pct: 84, bar: 'bg-amber-500' }
          ].map((b) => (
            <div key={b.name} className="p-3.5 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#09090b] space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-zinc-900 dark:text-white">{b.name}</span>
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                  ₹{b.used.toLocaleString('en-IN')} / ₹{b.cap.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="h-2 rounded-full bg-zinc-100 dark:bg-white/10 overflow-hidden">
                <div className={`h-full rounded-full ${b.bar}`} style={{ width: `${b.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (featureId === 'reports') {
    return (
      <div className="space-y-4">
        <div className="text-xs font-mono uppercase tracking-wider text-zinc-400">Monthly Spend Trend &amp; Exports</div>
        <div className="p-4 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#09090b] space-y-4">
          <div className="flex items-end gap-3 h-28 pt-2">
            {[
              { m: 'Jul', h: '52%' },
              { m: 'Aug', h: '68%' },
              { m: 'Sep', h: '59%' },
              { m: 'Oct', h: '84%' },
              { m: 'Nov', h: '74%', active: true }
            ].map((bar) => (
              <div key={bar.m} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <div
                  className={`w-full rounded-t-md ${
                    bar.active ? 'bg-[#6C47FF]' : 'bg-zinc-200 dark:bg-white/15'
                  }`}
                  style={{ height: bar.h }}
                />
                <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">{bar.m}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-zinc-100 dark:border-white/5">
            <FileSpreadsheet size={15} className="text-emerald-600 dark:text-emerald-400" />
            <span className="text-xs font-medium text-zinc-600 dark:text-zinc-300">Instant export formats:</span>
            {['.XLSX', '.CSV', '.JSON'].map((fmt) => (
              <span key={fmt} className="font-mono text-[11px] px-2 py-0.5 rounded bg-zinc-100 dark:bg-white/10 text-zinc-800 dark:text-zinc-200">
                {fmt}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (featureId === 'offline-support') {
    return (
      <div className="space-y-4">
        <div className="text-xs font-mono uppercase tracking-wider text-zinc-400">Zero-Signal Resilience</div>
        <div className="p-4 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#09090b] space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-medium text-amber-700 dark:text-amber-300">
              <Plane size={15} />
              <span>Offline Queue</span>
            </span>
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300">
              Saved on device
            </span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Log expenses on flights, metros, or low-signal basements without spinners or lost entries. Everything stays safely stored locally and syncs automatically later.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="text-xs font-mono uppercase tracking-wider text-zinc-400">Cross-Device Continuity</div>
      <div className="p-4 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#09090b] space-y-3">
        <div className="flex items-center justify-between gap-3 text-xs sm:text-sm">
          <div className="flex items-center gap-2 font-medium text-zinc-900 dark:text-white">
            <Smartphone size={16} className="text-[#6C47FF]" />
            <span>Android App</span>
          </div>
          <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">⇄ Synced</span>
          <div className="flex items-center gap-2 font-medium text-zinc-900 dark:text-white">
            <Globe size={16} className="text-[#6C47FF]" />
            <span>Web App</span>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          Sign in with your Google account to keep your personal expense ledger in sync across your phone and desktop browser, with full Excel/CSV backup anytime.
        </p>
      </div>
    </div>
  );
}

export default function HomePage({ apkState, onNavigate }) {
  const liveApk = !apkState.loading && apkState.info?.available ? apkState.info : null;
  const [selectedMode, setSelectedMode] = useState('UPI');
  const [entries, setEntries] = useState(INITIAL_ENTRIES);
  const [addedTotal, setAddedTotal] = useState(0);
  const [isOfflineSim, setIsOfflineSim] = useState(false);
  const [queuedCount, setQueuedCount] = useState(0);
  const [phoneThemeId, setPhoneThemeId] = useState('violet');
  const [activeFeatureId, setActiveFeatureId] = useState(CORE_FEATURES[0].id);

  const activePhoneTheme = PHONE_THEMES.find((t) => t.id === phoneThemeId) || PHONE_THEMES[0];
  const totalSpend = BASE_MONTH_TOTAL + addedTotal;
  const budgetPct = Math.min(100, Math.round((totalSpend / MONTHLY_BUDGET) * 100));

  const foodTotal = 6800 + entries.filter((e) => e.isNew && e.category === 'Food').reduce((s, e) => s + e.amount, 0);
  const travelTotal = 3100 + entries.filter((e) => e.isNew && e.category === 'Travel').reduce((s, e) => s + e.amount, 0);

  const handleQuickAdd = (chip) => {
    setAddedTotal((prev) => prev + chip.amount);
    if (isOfflineSim) {
      setQueuedCount((prev) => prev + 1);
    }
    setEntries((prev) => [
      {
        id: `${chip.label}-${Date.now()}`,
        label: chip.label,
        category: chip.category,
        mode: selectedMode,
        amount: chip.amount,
        isNew: true,
        queuedOffline: isOfflineSim
      },
      ...prev.slice(0, 2)
    ]);
  };

  const handleToggleOffline = () => {
    setIsOfflineSim((prev) => {
      const next = !prev;
      if (!next) {
        setQueuedCount(0);
        setEntries((curr) => curr.map((item) => ({ ...item, queuedOffline: false })));
      }
      return next;
    });
  };

  const handleResetDemo = () => {
    setEntries(INITIAL_ENTRIES);
    setAddedTotal(0);
    setSelectedMode('UPI');
    setIsOfflineSim(false);
    setQueuedCount(0);
  };

  const go = (e, routeKey) => {
    e.preventDefault();
    onNavigate(routeKey);
  };

  const activeFeature = CORE_FEATURES.find((f) => f.id === activeFeatureId) || CORE_FEATURES[0];

  return (
    <div data-testid="home-page" className="space-y-16 sm:space-y-24">
      {/* Architectural Ledger-Grid Hero */}
      <section className="ledger-grid-bg -mx-5 sm:-mx-8 lg:-mx-10 px-5 sm:px-8 lg:px-10 pt-4 sm:pt-8 pb-8 rounded-b-3xl border-b border-zinc-200/70 dark:border-white/5 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7 space-y-6 sm:space-y-7">
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-zinc-200/90 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] text-sm font-medium text-zinc-700 dark:text-zinc-300">
            <span
              className={`w-2 h-2 rounded-full ${
                liveApk ? 'bg-emerald-500' : 'bg-[#6C47FF]'
              }`}
            />
            <span>
              {liveApk
                ? `PocketNook v${liveApk.version} for Android (${liveApk.formattedSize}) · Also on Web`
                : 'Available for Android (APK) & Web Browser'}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-extrabold text-zinc-950 dark:text-white tracking-tight leading-[1.03]">
            Know where your money goes—offline, without noise.
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
            PocketNook works natively on Android and directly in modern web browsers—built around fast daily logging, clear category budgets, visual spending breakdowns, and Excel/CSV exports.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <a
              href={ROUTES.download.path}
              onClick={(e) => go(e, 'download')}
              data-testid="hero-download-apk-btn"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#6C47FF] hover:bg-[#5B27DC] text-white font-semibold text-base shadow-md shadow-[#6C47FF]/25 transition-all"
            >
              <Download size={18} />
              <span>{liveApk ? `Download APK (v${liveApk.version})` : 'Download Android APK'}</span>
            </a>

            <a
              href={WEB_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-web-app-btn"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-zinc-200 dark:border-white/15 bg-white/90 dark:bg-white/5 hover:bg-zinc-50 dark:hover:bg-white/10 text-zinc-900 dark:text-zinc-100 font-semibold text-base transition-colors"
            >
              <span>Open Web App</span>
              <ArrowUpRight size={17} />
            </a>

            <a
              href={ROUTES.features.path}
              onClick={(e) => go(e, 'features')}
              data-testid="hero-features-btn"
              className="inline-flex items-center gap-1.5 px-2 py-2.5 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white font-medium text-base transition-colors"
            >
              <span>Inspect features</span>
              <ArrowRight size={16} />
            </a>
          </div>

          <dl className="grid grid-cols-3 gap-6 pt-6 border-t border-zinc-200/80 dark:border-white/10 max-w-xl text-sm sm:text-base">
            <div>
              <dt className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">Platforms</dt>
              <dd className="font-semibold text-zinc-900 dark:text-white mt-0.5">Android &amp; Web</dd>
            </div>
            <div>
              <dt className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">Android Min</dt>
              <dd className="font-semibold text-zinc-900 dark:text-white mt-0.5">7.0 or newer</dd>
            </div>
            <div>
              <dt className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">Exports</dt>
              <dd className="font-semibold text-zinc-900 dark:text-white mt-0.5">Excel, CSV &amp; JSON</dd>
            </div>
          </dl>
        </div>

        {/* Interactive Offline-First Simulator & Theme Preview */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-end gap-3.5">
          <div
            aria-label="Interactive PocketNook offline-first simulator"
            className={`w-full max-w-[404px] rounded-[34px] border border-zinc-300/90 dark:border-white/15 bg-zinc-50 dark:bg-[#111114] p-4 shadow-2xl ${activePhoneTheme.glow} transition-shadow duration-300`}
          >
            <div className="rounded-[24px] bg-white dark:bg-[#16161b] border border-zinc-200/80 dark:border-white/10 overflow-hidden">
              <div className="px-5 py-3.5 border-b border-zinc-200/70 dark:border-white/10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <BrandLogo size={26} />
                  <span className="text-sm font-semibold text-zinc-900 dark:text-white">PocketNook</span>
                </div>

                <button
                  type="button"
                  data-testid="demo-offline-toggle"
                  onClick={handleToggleOffline}
                  aria-pressed={isOfflineSim}
                  className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                    isOfflineSim
                      ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30'
                      : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20'
                  }`}
                >
                  {isOfflineSim ? <Plane size={12} /> : <Wifi size={12} />}
                  <span>
                    {isOfflineSim
                      ? queuedCount > 0
                        ? `Offline · ${queuedCount} queued`
                        : 'Airplane Mode'
                      : 'Online · Synced'}
                  </span>
                </button>
              </div>

              <div className="p-5 space-y-4">
                <div
                  className={`p-4 rounded-xl ${activePhoneTheme.cardBg} border border-white/10 text-white space-y-2.5 transition-colors duration-300`}
                >
                  <div className="flex items-center justify-between text-xs text-zinc-300">
                    <span>Monthly Spend</span>
                    <span className="font-mono tabular-nums">{budgetPct}% of ₹25,000</span>
                  </div>
                  <div data-testid="demo-total-spend" className="text-3xl font-bold tracking-tight tabular-nums">
                    ₹{totalSpend.toLocaleString('en-IN')}
                  </div>
                  <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${budgetPct}%`, backgroundColor: activePhoneTheme.accent }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-zinc-300/90 pt-0.5 tabular-nums">
                    <span>Food: ₹{foodTotal.toLocaleString('en-IN')}</span>
                    <span>Travel: ₹{travelTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Tactile Speed-Chip Demo */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-medium">
                      {isOfflineSim ? 'Log offline (no signal needed)' : 'Try quick logging'}
                    </span>
                    <div className="flex items-center gap-1">
                      {['UPI', 'Cash', 'Card'].map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setSelectedMode(mode)}
                          className={`px-2 py-0.5 rounded text-[11px] font-medium cursor-pointer transition-colors ${
                            selectedMode === mode
                              ? 'text-white'
                              : 'text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/5'
                          }`}
                          style={selectedMode === mode ? { backgroundColor: activePhoneTheme.dot } : undefined}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_CHIPS.map((chip) => (
                      <button
                        key={chip.label}
                        type="button"
                        data-testid={`demo-chip-${chip.label.toLowerCase().replace(/[^a-z]/g, '')}`}
                        onClick={() => handleQuickAdd(chip)}
                        className="px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.03] hover:border-[#6C47FF] text-xs font-medium text-zinc-800 dark:text-zinc-200 cursor-pointer transition-colors tabular-nums"
                      >
                        + {chip.label} ₹{chip.amount}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 pb-1">
                    <span className="font-medium">Recent entries</span>
                    {addedTotal > 0 || isOfflineSim ? (
                      <button
                        type="button"
                        onClick={handleResetDemo}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6C47FF] dark:text-[#A78BFA] hover:underline cursor-pointer"
                      >
                        <RotateCcw size={10} />
                        <span>Reset</span>
                      </button>
                    ) : (
                      <span>Try Airplane Mode above</span>
                    )}
                  </div>
                  <div className="divide-y divide-zinc-100 dark:divide-white/5">
                    {entries.map((row) => (
                      <div key={row.id} className="py-2 flex items-center justify-between gap-2 text-sm">
                        <div className="min-w-0">
                          <div className="font-medium text-zinc-900 dark:text-zinc-100 truncate flex items-center gap-1.5">
                            <span className="truncate">{row.label}</span>
                            {row.queuedOffline ? (
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 font-medium shrink-0">
                                Local
                              </span>
                            ) : row.isNew ? (
                              <CheckCircle2 size={12} className="text-emerald-500 shrink-0" />
                            ) : null}
                          </div>
                          <div className="text-xs text-zinc-500 dark:text-zinc-400">
                            {row.category} · {row.mode}
                          </div>
                        </div>
                        <span className="font-mono font-semibold text-zinc-900 dark:text-white tabular-nums shrink-0">
                          -₹{row.amount}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full max-w-[404px] px-2 flex items-center justify-between text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
            <span>Theme preview: {activePhoneTheme.name}</span>
            <div className="flex items-center gap-2.5" role="group" aria-label="Preview PocketNook app themes">
              {PHONE_THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-label={`Preview ${t.name} theme`}
                  aria-pressed={phoneThemeId === t.id}
                  onClick={() => setPhoneThemeId(t.id)}
                  className={`w-4 h-4 rounded-full cursor-pointer transition-transform ${
                    phoneThemeId === t.id ? 'scale-125 ring-2 ring-offset-2 ring-zinc-400 dark:ring-offset-[#09090b]' : 'opacity-75 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: t.dot }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Feature Stage */}
      <section aria-labelledby="home-features-heading" className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#6C47FF] dark:text-[#A78BFA]">
              Inside PocketNook
            </p>
            <h2
              id="home-features-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white mt-1"
            >
              Built for everyday personal finance
            </h2>
          </div>
          <a
            href={ROUTES.features.path}
            onClick={(e) => go(e, 'features')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6C47FF] dark:text-[#A78BFA] hover:underline"
          >
            <span>Detailed breakdown</span>
            <ArrowRight size={15} />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 divide-y divide-zinc-200 dark:divide-white/10 border-y border-zinc-200 dark:border-white/10">
            {CORE_FEATURES.map((feat, idx) => {
              const selected = activeFeatureId === feat.id;
              return (
                <button
                  key={feat.id}
                  type="button"
                  onClick={() => setActiveFeatureId(feat.id)}
                  aria-pressed={selected}
                  data-testid={`feature-tab-${feat.id}`}
                  className={`w-full text-left py-4 sm:py-5 px-3 sm:px-4 flex items-baseline gap-3.5 cursor-pointer transition-colors border-l-2 ${
                    selected
                      ? 'border-l-[#6C47FF] bg-zinc-50/90 dark:bg-white/[0.04]'
                      : 'border-l-transparent hover:bg-zinc-50/50 dark:hover:bg-white/[0.02]'
                  }`}
                >
                  <span className="font-mono text-sm text-zinc-400 dark:text-zinc-500">
                    0{idx + 1}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-base sm:text-lg font-semibold text-zinc-950 dark:text-white">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {feat.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div
            data-testid="feature-stage-preview"
            className="lg:col-span-6 rounded-2xl border border-zinc-200 dark:border-white/10 bg-[var(--bg-subtle)] p-6 sm:p-8 space-y-5"
          >
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-zinc-950 dark:text-white">{activeFeature.title}</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">{activeFeature.summary}</p>
            </div>
            <FeatureStagePreview featureId={activeFeature.id} />
          </div>
        </div>
      </section>

      <UpdateArchitectureSection id="home-updates" />
    </div>
  );
}

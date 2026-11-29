import React, { useState } from 'react';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { ROUTES } from '../services/siteRouter';
import { GITHUB_RELEASES_URL, SUPPORT_EMAIL } from '../data/siteContent';
import BrandLogo from './BrandLogo';

const NAV_ITEMS = [
  { key: 'home', label: 'Overview' },
  { key: 'download', label: 'Download' },
  { key: 'features', label: 'Features' },
  { key: 'privacy', label: 'Privacy' },
  { key: 'support', label: 'Support' }
];

export default function SiteLayout({ activeRoute, onNavigate, children }) {
  const { isDark, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e, routeKey) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(routeKey);
  };

  return (
    <div className="min-h-dvh bg-[var(--bg-page)] text-zinc-900 dark:text-zinc-100 flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#6C47FF] focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 bg-white/85 dark:bg-[#09090b]/85 backdrop-blur-xl border-b border-zinc-200/80 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-[74px] flex items-center justify-between gap-6">
          <a
            href={ROUTES.home.path}
            onClick={(e) => handleLinkClick(e, 'home')}
            className="flex items-center gap-3 shrink-0 group"
          >
            <BrandLogo size={38} className="transition-transform duration-200 group-hover:scale-105" />
            <div className="leading-none">
              <span className="font-bold text-base sm:text-lg tracking-tight text-zinc-950 dark:text-white block">
                PocketNook
              </span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400 block mt-0.5">
                Android &amp; Web
              </span>
            </div>
          </a>

          {/* Segmented Pill Nav Track */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-zinc-100/90 dark:bg-white/[0.05] border border-zinc-200/70 dark:border-white/10"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeRoute === item.key;
              return (
                <a
                  key={item.key}
                  href={ROUTES[item.key].path}
                  onClick={(e) => handleLinkClick(e, item.key)}
                  aria-current={active ? 'page' : undefined}
                  data-testid={`nav-${item.key}`}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    active
                      ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-900 dark:text-white'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={ROUTES.download.path}
              onClick={(e) => handleLinkClick(e, 'download')}
              data-testid="header-apk-cta"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#6C47FF] hover:bg-[#5B27DC] text-white text-sm font-semibold shadow-sm shadow-[#6C47FF]/25 transition-all"
            >
              <span>Download App</span>
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="w-10 h-10 rounded-xl flex items-center justify-center border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/5 cursor-pointer transition-colors"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              data-testid="mobile-menu-toggle"
              className="md:hidden w-10 h-10 rounded-xl flex items-center justify-center border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-200 cursor-pointer"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="md:hidden border-t border-zinc-200 dark:border-white/10 bg-white dark:bg-[#09090b] px-5 py-4 space-y-1.5"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeRoute === item.key;
              return (
                <a
                  key={item.key}
                  href={ROUTES[item.key].path}
                  onClick={(e) => handleLinkClick(e, item.key)}
                  aria-current={active ? 'page' : undefined}
                  data-testid={`mobile-nav-${item.key}`}
                  className={`block px-3.5 py-2.5 rounded-lg text-base font-medium ${
                    active
                      ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-950'
                      : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-16">
        {children}
      </main>

      <footer className="border-t border-zinc-200 dark:border-white/10 bg-[var(--bg-subtle)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-zinc-500 dark:text-zinc-400">
          <div className="flex items-center gap-3">
            <BrandLogo size={26} />
            <span>
              PocketNook for Android &amp; Web · Built by Raj Shinde (
              <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-zinc-900 dark:hover:text-white underline underline-offset-2">
                {SUPPORT_EMAIL}
              </a>
              )
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {NAV_ITEMS.filter((item) => item.key !== 'home').map((item) => (
              <a
                key={item.key}
                href={ROUTES[item.key].path}
                onClick={(e) => handleLinkClick(e, item.key)}
                className="hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href={GITHUB_RELEASES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              <span>Releases</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export const ROUTES = {
  home: {
    path: '/',
    title: 'PocketNook — Personal Expense Tracker for Android & Web',
    description: 'Use PocketNook on Android or directly on the Web. Offline-first expense tracking, categories, visual reports, Excel exports, and optional cloud sync.'
  },
  download: {
    path: '/download',
    title: 'Download PocketNook — Android APK & Web App',
    description: 'Download PocketNook for Android or open the PocketNook Web App directly in Chrome, Safari, or Edge.'
  },
  features: {
    path: '/features',
    title: 'Features — PocketNook Personal Expense Tracker',
    description: 'Explore PocketNook features: quick daily expense logging, flexible categories, visual monthly reports, offline-first persistence, and Excel/CSV exports.'
  },
  privacy: {
    path: '/privacy',
    title: 'Privacy Policy — PocketNook',
    description: 'Learn how PocketNook handles on-device expense data, Google Sign-In, cloud sync, and downloads without third-party tracking.'
  },
  support: {
    path: '/support',
    title: 'Support & Troubleshooting — PocketNook',
    description: 'Get help installing PocketNook on Android, verifying APK SHA-256 checksums, understanding OTA vs native updates, and contacting support.'
  }
};

export function resolveRouteKey(pathname = '/', hash = '') {
  const cleanHash = String(hash || '').replace(/^#\/?/, '').split('?')[0].toLowerCase();
  if (cleanHash === 'download' || cleanHash === 'android' || cleanHash === 'apk') return 'download';
  if (cleanHash === 'features') return 'features';
  if (cleanHash === 'privacy' || cleanHash === 'terms') return 'privacy';
  if (cleanHash === 'support' || cleanHash === 'help') return 'support';

  const cleanPath = String(pathname || '/').replace(/\/+$/, '').toLowerCase() || '/';
  if (cleanPath === '/' || cleanPath === '') return 'home';
  if (cleanPath === '/download' || cleanPath === '/android' || cleanPath === '/apk') return 'download';
  if (cleanPath === '/features') return 'features';
  if (cleanPath === '/privacy') return 'privacy';
  if (cleanPath === '/support' || cleanPath === '/help') return 'support';

  return 'home';
}

export function applyRouteSeoMetadata(routeKey) {
  if (typeof document === 'undefined') return;
  const meta = ROUTES[routeKey] || ROUTES.home;
  document.title = meta.title;
  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) {
    descEl.setAttribute('content', meta.description);
  }
}

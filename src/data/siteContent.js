export const SUPPORT_EMAIL = 'raaajshinde@gmail.com';
export const WEB_APP_URL = 'https://alwaysrajshinde.github.io/PocketNook/';
export const GITHUB_ISSUES_URL = 'https://github.com/alwaysrajshinde/PocketNook/issues';
export const GITHUB_RELEASES_URL = 'https://github.com/alwaysrajshinde/PocketNook/releases';

export const CORE_FEATURES = [
  {
    id: 'expense-tracking',
    title: 'Fast Expense Tracking',
    summary: 'Record daily cash, UPI, and card transactions in seconds without bloated forms.',
    details: [
      'Quick-entry amounts, dates, notes, and payment modes designed for fast one-handed mobile logging.',
      'Edit or remove past transactions cleanly and review recent spending across any month.',
      'Clear daily and monthly totals that stay responsive even with months of history.'
    ]
  },
  {
    id: 'categories',
    title: 'Categories & Monthly Budgets',
    summary: 'Organize spending cleanly and keep monthly targets visible as you log expenses.',
    details: [
      'Group spending into clear categories such as Food, Travel, Utilities, Shopping, and custom buckets.',
      'Track budget progress per category and overall monthly limits before overspending happens.',
      'Consistent category labels remain aligned across mobile views, reports, and exports.'
    ]
  },
  {
    id: 'reports',
    title: 'Visual Reports & Data Exports',
    summary: 'Turn raw expense logs into category breakdowns, multi-month trends, and downloadable files.',
    details: [
      'Inspect category proportions and multi-month spending trends at a glance.',
      'Export your financial ledger cleanly to Excel (.xlsx), CSV, or JSON files whenever you want.',
      'All charts render directly from your local ledger without waiting for third-party report servers.'
    ]
  },
  {
    id: 'offline-support',
    title: 'Offline-First Android & Web Reliability',
    summary: 'Add and browse expenses anywhere—on Android or in your web browser, even offline.',
    details: [
      'Use PocketNook natively via the signed Android APK or open it directly on desktop and mobile browsers via the Web App.',
      'Expenses are saved directly on your device so logging never blocks when connectivity drops.',
      'Upgrading from one official signed Android APK to a newer version preserves existing local data.'
    ]
  },
  {
    id: 'cloud-backup',
    title: 'Google Sign-In & Cloud Backup',
    summary: 'Keep your expense ledger synchronized across your devices and exportable anytime.',
    details: [
      'Sign in securely with Google or email to link your ledger across Android and Web.',
      'Offline additions queue automatically and synchronize once internet connectivity returns.',
      'Download full offline backups anytime in Microsoft Excel (.xlsx), CSV, or JSON.'
    ]
  }
];

export const INSTALL_STEPS = [
  {
    step: '1',
    title: 'Download the verified APK',
    desc: 'Use the Download APK button on this page to fetch PocketNook-v...-release.apk directly from official GitHub Releases.'
  },
  {
    step: '2',
    title: 'Allow browser installation once',
    desc: 'Open the downloaded .apk file from your browser or Android Files app. If Android asks, enable "Allow from this source" for your browser.'
  },
  {
    step: '3',
    title: 'Install or upgrade in place',
    desc: 'Never uninstall PocketNook before upgrading—tap Install / Update directly so your local expenses and preferences remain intact.'
  },
  {
    step: '4',
    title: 'Verify package identity & checksum',
    desc: 'Confirm the app name is PocketNook (com.pocketnook.app) and optionally match the SHA-256 digest shown below before installing.'
  }
];

export const UPDATE_MODEL_LAYERS = [
  {
    layer: 'First Install',
    badge: 'Android APK',
    title: 'Download once from this page',
    body: 'First-time Android users install the official PocketNook app using the Android APK above (or use the Web App right in Chrome or Safari).'
  },
  {
    layer: 'Regular App Updates',
    badge: 'Automatic',
    title: 'Compatible improvements arrive silently',
    body: 'For screen updates, bug fixes, and everyday improvements, PocketNook verifies and prepares the update automatically and applies it the next time you open the app.'
  },
  {
    layer: 'Major Android Updates',
    badge: 'New APK',
    title: 'Android system changes require a new APK',
    body: 'Updates that touch Android permissions, plugins, or native phone features cannot update automatically inside the app—simply revisit this page to install the new APK.'
  }
];

export const SUPPORT_FAQS = [
  {
    q: 'Will upgrading via the official APK erase my existing expenses?',
    a: 'No, as long as you install the official signed APK over your existing official installation without uninstalling first. Installing cleanly in place preserves your local expense records.'
  },
  {
    q: 'Why did Android warn about installing from an unknown source?',
    a: 'Because PocketNook distributes its APK directly from this official website and GitHub Releases rather than Google Play, Android asks once for permission to install APK files opened from your browser.'
  },
  {
    q: 'Why does Android say "App not installed" or package conflict?',
    a: 'All official public releases use package ID com.pocketnook.app and the official release signing key. If an older test or debug build with a different signing certificate was installed, it cannot upgrade cleanly in place—export/back up your data first before switching builds.'
  },
  {
    q: 'When do updates happen automatically vs requiring a new APK?',
    a: 'Compatible web-layer fixes and UI improvements update automatically in the background and apply on your next cold launch. Native Android runtime, permission, or plugin updates require downloading the latest signed APK here.'
  },
  {
    q: 'How can I verify my downloaded APK matches the published SHA-256?',
    a: 'On Linux or Termux run "sha256sum PocketNook-v...-release.apk". On Windows PowerShell run "Get-FileHash PocketNook-v...-release.apk -Algorithm SHA256". Compare the lowercase hex result against the SHA-256 value displayed on /download.'
  },
  {
    q: 'Can I use PocketNook on desktop or mobile browsers without installing an APK?',
    a: 'Yes. PocketNook also runs directly on the web (including installable browser usage on desktop, Android, and iOS) using the same offline-first workflow and optional cloud sync.'
  },
  {
    q: 'What should I check if Google Sign-In or cloud sync fails?',
    a: 'Ensure your device has active internet connectivity when triggering sync and confirm Google Play Services is enabled on Android. Offline expenses stay saved locally on your device until sync succeeds.'
  }
];

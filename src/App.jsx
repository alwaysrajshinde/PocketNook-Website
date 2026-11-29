import React, { useCallback, useEffect, useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import SiteLayout from './components/SiteLayout';
import HomePage from './pages/HomePage';
import DownloadPage from './pages/DownloadPage';
import FeaturesPage from './pages/FeaturesPage';
import PrivacyPage from './pages/PrivacyPage';
import SupportPage from './pages/SupportPage';
import { fetchLatestStableApkInfo } from './services/apkDistributionService';
import { applyRouteSeoMetadata, resolveRouteKey, ROUTES } from './services/siteRouter';

function WebsiteContent() {
  const [routeKey, setRouteKey] = useState(() =>
    resolveRouteKey(window.location.pathname, window.location.hash)
  );
  const [apkState, setApkState] = useState({ loading: true, info: null });

  const loadApkInfo = useCallback(async () => {
    setApkState((prev) => ({ ...prev, loading: true }));
    const info = await fetchLatestStableApkInfo();
    setApkState({ loading: false, info });
  }, []);

  useEffect(() => {
    loadApkInfo();
  }, [loadApkInfo]);

  useEffect(() => {
    applyRouteSeoMetadata(routeKey);
  }, [routeKey]);

  useEffect(() => {
    const syncFromLocation = () => {
      setRouteKey(resolveRouteKey(window.location.pathname, window.location.hash));
    };
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  const handleNavigate = useCallback((nextKey) => {
    const target = ROUTES[nextKey] ? nextKey : 'home';
    const nextPath = ROUTES[target].path;
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState({}, '', nextPath);
    }
    setRouteKey(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <SiteLayout activeRoute={routeKey} onNavigate={handleNavigate}>
      {routeKey === 'download' && <DownloadPage apkState={apkState} onRetry={loadApkInfo} />}
      {routeKey === 'features' && <FeaturesPage onNavigate={handleNavigate} />}
      {routeKey === 'privacy' && <PrivacyPage />}
      {routeKey === 'support' && <SupportPage />}
      {routeKey === 'home' && <HomePage apkState={apkState} onNavigate={handleNavigate} />}
    </SiteLayout>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <WebsiteContent />
    </ThemeProvider>
  );
}

/**
 * DeliverHire Mobile App Deep-Linking & Redirection Engine
 * Recreates the exact candidate app redirection behavior inspired by Lokal (get.lokal.localjobs):
 * 1. Checks device environment (Android, iOS, Desktop).
 * 2. Attempts deep link / Android Intent scheme.
 * 3. Falls back to Google Play Store if app is not installed.
 * 4. Falls back to configurable /download-app landing page if app is unreleased or on desktop.
 * 5. Preserves destination parameters (e.g. targetJobId, ref).
 */

export interface AppRedirectionConfig {
  packageName: string;
  appScheme: string;
  playStoreUrl: string;
  isPublished: boolean;
  fallbackWebUrl: string;
}

export const APP_CONFIG: AppRedirectionConfig = {
  packageName: 'com.deliverhire.app',
  appScheme: 'deliverhire',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.deliverhire.app',
  isPublished: true, // Set to false to switch to "App Coming Soon" fallback mode
  fallbackWebUrl: '/download-app',
};

/**
 * Detects if the current user agent is on a mobile device
 */
export const isMobileDevice = (): boolean => {
  if (typeof window === 'undefined' || !navigator.userAgent) return false;
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};

/**
 * Detects if the current device is Android
 */
export const isAndroid = (): boolean => {
  if (typeof window === 'undefined' || !navigator.userAgent) return false;
  return /Android/i.test(navigator.userAgent);
};

/**
 * Builds custom URI scheme deep link
 * Example: lokaljobs://job/4?ref=web_redirect
 */
export const buildDeepLink = (targetPath: string = ''): string => {
  const cleanPath = targetPath.startsWith('/') ? targetPath.slice(1) : targetPath;
  return `${APP_CONFIG.appScheme}://${cleanPath}`;
};

/**
 * Builds standard Android Intent URL for guaranteed Play Store fallback on Android Chrome
 * Example: intent://job/4#Intent;scheme=lokaljobs;package=get.lokal.localjobs;S.browser_fallback_url=https%3A...;end
 */
export const buildAndroidIntentUrl = (targetPath: string = '', fallbackUrl?: string): string => {
  const cleanPath = targetPath.startsWith('/') ? targetPath.slice(1) : targetPath;
  const fallback = fallbackUrl || APP_CONFIG.playStoreUrl;
  const encodedFallback = encodeURIComponent(fallback);

  return `intent://${cleanPath}#Intent;scheme=${APP_CONFIG.appScheme};package=${APP_CONFIG.packageName};S.browser_fallback_url=${encodedFallback};end`;
};

/**
 * Core Redirection Handler
 * Attempts to launch installed native app, then cleanly falls back to Play Store or /download-app
 */
export const triggerAppRedirection = (options?: {
  targetPath?: string;
  onFallback?: (reason: string) => void;
  openInNewTab?: boolean;
}): void => {
  const targetPath = options?.targetPath || 'home';
  const isMobile = isMobileDevice();
  const android = isAndroid();

  if (!isMobile) {
    // On Desktop: Navigate or redirect to the rich QR code / SMS download landing page
    const destination = `${APP_CONFIG.fallbackWebUrl}?target=${encodeURIComponent(targetPath)}`;
    window.location.href = destination;
    return;
  }

  // Mobile Android: Attempt Intent or Custom Scheme with timeout fallback
  if (android) {
    const intentUrl = buildAndroidIntentUrl(targetPath);
    const deepLinkUrl = buildDeepLink(targetPath);
    const fallbackTarget = APP_CONFIG.isPublished
      ? APP_CONFIG.playStoreUrl
      : `${APP_CONFIG.fallbackWebUrl}?target=${encodeURIComponent(targetPath)}`;

    let hasBlurred = false;
    const handleBlur = () => {
      hasBlurred = true;
      window.removeEventListener('blur', handleBlur);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        hasBlurred = true;
        window.removeEventListener('blur', handleBlur);
        document.removeEventListener('visibilitychange', handleVisibilityChange);
      }
    };

    window.addEventListener('blur', handleBlur);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Try opening Android Intent first
    try {
      window.location.href = intentUrl;
    } catch {
      window.location.href = deepLinkUrl;
    }

    // Fallback timer: if window is still visible after 1600ms, app is not installed
    setTimeout(() => {
      window.removeEventListener('blur', handleBlur);
      document.removeEventListener('visibilitychange', handleVisibilityChange);

      if (!hasBlurred && !document.hidden) {
        if (options?.onFallback) {
          options.onFallback('app_not_installed');
        }
        window.location.href = fallbackTarget;
      }
    }, 1600);
  } else {
    // iOS / other mobile:
    const deepLinkUrl = buildDeepLink(targetPath);
    const fallbackTarget = `${APP_CONFIG.fallbackWebUrl}?target=${encodeURIComponent(targetPath)}`;

    const startTime = Date.now();
    window.location.href = deepLinkUrl;

    setTimeout(() => {
      if (Date.now() - startTime < 2000 && !document.hidden) {
        window.location.href = fallbackTarget;
      }
    }, 1500);
  }
};


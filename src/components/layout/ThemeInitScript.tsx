'use client';

import { useLayoutEffect, useRef } from 'react';
import { useServerInsertedHTML } from 'next/navigation';
import {
  applyThemeSettings,
  getStoredAccentPreset,
  getStoredThemeMode,
} from '@/lib/theme';

const THEME_INIT_SCRIPT = `
(function () {
  try {
    var mode = localStorage.getItem('covercraft_theme_mode');
    var accent = localStorage.getItem('covercraft_accent_preset');
    var root = document.documentElement;
    root.setAttribute('data-theme', mode === 'light' ? 'light' : 'dark');
    root.setAttribute('data-accent',
      ['electric-blue', 'violet-aurora', 'emerald-matrix', 'rose-gold'].indexOf(accent) !== -1 ? accent : 'monochrome'
    );
  } catch (e) {}
})();
`;

/**
 * Injects the synchronous pre-paint theme script via Next.js server HTML
 * insertion instead of a manual `<head>` child in RootLayout, preventing
 * browser-extension `<head>` script injections from causing hydration mismatches.
 */
export function ThemeInitScript() {
  const isInserted = useRef(false);

  useServerInsertedHTML(() => {
    if (isInserted.current) {
      return null;
    }
    isInserted.current = true;
    return (
      <script
        id="theme-init-script"
        dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
      />
    );
  });

  // Re-apply theme attributes before paint if React Strict Mode resets <html> in dev.
  useLayoutEffect(() => {
    applyThemeSettings(getStoredThemeMode(), getStoredAccentPreset());
  }, []);

  return null;
}

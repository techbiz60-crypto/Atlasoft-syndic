/**
 * Safely read from localStorage without throwing when storage access is denied
 * (e.g. strict browser privacy settings or blocked site data).
 */
export function getStorageItem(key: string): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

/**
 * Safely write to localStorage without throwing when storage access is denied.
 */
export function setStorageItem(key: string, value: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors (private browsing, blocked cookies/storage, quota, etc.)
  }
}

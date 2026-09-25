import { Injectable } from '@angular/core';

/**
 * Thin, crash-proof wrapper around sessionStorage.
 * Used for session-only data (Expense Planner entries, Needs vs Wants score).
 * Nothing here ever leaves the browser - no backend, no external server.
 */
@Injectable({
  providedIn: 'root',
})
export class SessionStorageService {
  /** sessionStorage is sometimes disabled (private mode) - hence the safe access. */
  private get storage(): Storage | null {
    try {
      const testKey = '__bb_test__';
      window.sessionStorage.setItem(testKey, '1');
      window.sessionStorage.removeItem(testKey);
      return window.sessionStorage;
    } catch {
      return null;
    }
  }

  get<T>(key: string): T | null {
    const storage = this.storage;
    if (!storage) {
      return null;
    }
    try {
      const raw = storage.getItem(key);
      return raw === null ? null : (JSON.parse(raw) as T);
    } catch {
      return null;
    }
  }

  set<T>(key: string, value: T): void {
    const storage = this.storage;
    if (!storage) {
      return;
    }
    try {
      storage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage full / unavailable - session data is optional, ignore */
    }
  }

  remove(key: string): void {
    try {
      this.storage?.removeItem(key);
    } catch {
      /* ignore */
    }
  }

  clear(): void {
    try {
      this.storage?.clear();
    } catch {
      /* ignore */
    }
  }
}

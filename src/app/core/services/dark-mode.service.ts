import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

const STORAGE_KEY = 'budgetbasics_dark_mode';
const DARK_CLASS = 'dark';

/**
 * Dark mode state (Section 7 + Section 10.5).
 * - BehaviorSubject holds the current value
 * - the `dark` class is applied to document.body (and <html> so Tailwind's
 *   dark: variant also works on the body element itself)
 * - the preference is remembered in localStorage
 */
@Injectable({
  providedIn: 'root',
})
export class DarkModeService {
  private readonly isDarkSubject = new BehaviorSubject<boolean>(false);

  readonly isDark$: Observable<boolean> = this.isDarkSubject.asObservable();

  constructor() {
    const stored = this.readPreference();
    const prefersDark =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;

    this.apply(stored ?? prefersDark, false);
  }

  get isDark(): boolean {
    return this.isDarkSubject.value;
  }

  toggle(): void {
    this.apply(!this.isDarkSubject.value, true);
  }

  private apply(value: boolean, persist: boolean): void {
    this.isDarkSubject.next(value);

    try {
      document.documentElement.classList.toggle(DARK_CLASS, value);
      document.body.classList.toggle(DARK_CLASS, value);
    } catch {
      /* document not available */
    }

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, value ? 'true' : 'false');
      } catch {
        /* localStorage disabled - preference just is not remembered */
      }
    }
  }

  private readPreference(): boolean | null {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw === 'true') {
        return true;
      }
      if (raw === 'false') {
        return false;
      }
      return null;
    } catch {
      return null;
    }
  }
}

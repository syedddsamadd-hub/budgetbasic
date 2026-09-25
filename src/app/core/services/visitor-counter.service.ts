import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

const STORAGE_KEY = 'budgetbasics_visitor_count';

/**
 * Simulated visitor counter (Section 5.1). The number only lives in the
 * browser's localStorage - there is no backend and no analytics service.
 */
@Injectable({
  providedIn: 'root',
})
export class VisitorCounterService {
  private readonly countSubject = new BehaviorSubject<number>(0);

  readonly count$: Observable<number> = this.countSubject.asObservable();

  constructor() {
    // Increment on every app load (page refresh = one visit).
    this.countSubject.next(this.incrementCount());
  }

  getCount(): number {
    return this.countSubject.value;
  }

  private incrementCount(): number {
    const current = this.readStoredCount();
    const next = current + 1;

    try {
      window.localStorage.setItem(STORAGE_KEY, String(next));
    } catch {
      /* localStorage disabled - counter still works for this page view */
    }

    return next;
  }

  private readStoredCount(): number {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed = raw === null ? 0 : Number.parseInt(raw, 10);
      return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    } catch {
      return 0;
    }
  }
}

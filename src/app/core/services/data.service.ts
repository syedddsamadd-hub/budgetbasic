import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, of, shareReplay } from 'rxjs';

import { ChatbotResponse } from '../models/chatbot-response.model';
import { Infographic } from '../models/infographic.model';
import { Mistake } from '../models/mistake.model';
import { NeedsWantsItem } from '../models/needs-wants-item.model';
import { Tip } from '../models/tip.model';

/** All static content lives in src/assets/data and is read-only. */
const DATA_PATH = 'assets/data';

/**
 * Single entry point for every JSON content file.
 * Section 5.2: fetches every JSON file with HttpClient; all methods return Observable<T[]>.
 * Responses are cached (shareReplay) so navigating between pages does not re-download data.
 */
@Injectable({
  providedIn: 'root',
})
export class DataService {
  private readonly cache = new Map<string, Observable<unknown>>();

  constructor(private readonly http: HttpClient) {}

  getTips(): Observable<Tip[]> {
    return this.load<Tip[]>('tips.json');
  }

  getMistakes(): Observable<Mistake[]> {
    return this.load<Mistake[]>('mistakes.json');
  }

  getNeedsWantsItems(): Observable<NeedsWantsItem[]> {
    return this.load<NeedsWantsItem[]>('needs-wants-items.json');
  }

  getInfographics(): Observable<Infographic[]> {
    return this.load<Infographic[]>('infographics.json');
  }

  getChatbotResponses(): Observable<ChatbotResponse[]> {
    return this.load<ChatbotResponse[]>('chatbot-responses.json');
  }

  getExpenseCategories(): Observable<string[]> {
    return this.load<string[]>('expense-categories.json');
  }

  /**
   * Fetches one JSON file and caches the resulting observable.
   * A failed request resolves to an empty array instead of crashing the app
   * (reliability requirement - Section 7).
   */
  private load<T>(fileName: string): Observable<T> {
    const cached = this.cache.get(fileName);
    if (cached) {
      return cached as Observable<T>;
    }

    const request$ = this.http.get<T>(`${DATA_PATH}/${fileName}`).pipe(
      catchError((error: unknown) => {
        // eslint-disable-next-line no-console
        console.error(`[DataService] Failed to load "${fileName}".`, error);
        return of([] as unknown as T);
      }),
      shareReplay(1),
    );

    this.cache.set(fileName, request$);
    return request$;
  }
}

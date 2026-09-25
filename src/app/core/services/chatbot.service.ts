import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, catchError, map, of, switchMap, tap } from 'rxjs';

import { ChatMessage, ChatbotResponse } from '../models/chatbot-response.model';
import { API_UNAVAILABLE_RESPONSE } from '../data/site-knowledge';
import { ChatbotApiService } from './chatbot-api.service';
import { DataService } from './data.service';

const EMPTY_INPUT_RESPONSE =
  'Please type a question first - or click one of the suggested questions below.';

/**
 * Chatbot brain.
 *
 * Order of resolution (Section 5.10 + the optional AI layer):
 *   1. Local keyword match against chatbot-responses.json  -> instant, offline.
 *   2. If nothing matched AND the API is enabled            -> ask the AI.
 *   3. API disabled / failed / empty                        -> spec fallback message.
 *
 * Step 2 is an enhancement requested on top of the requirements document; with
 * `chatbotApi.enabled = false` the service behaves exactly like the spec.
 */
@Injectable({
  providedIn: 'root',
})
export class ChatbotService {
  private readonly dataService = inject(DataService);
  private readonly apiService = inject(ChatbotApiService);

  /** Exact fallback required by the specification. */
  static readonly FALLBACK_RESPONSE =
    "I don't have an answer for that yet -- try a suggested question below.";

  /** Suggested prompt buttons shown inside the chat panel. */
  readonly suggestedPrompts: string[] = [
    'What is a need?',
    'How much should I save?',
    'How do I avoid overspending?',
  ];

  /** Short educational disclaimer - always visible in the chat panel. */
  readonly disclaimer =
    'This chatbot only provides basic educational information, not professional financial advice.';

  private responses: ChatbotResponse[] = [];
  private loaded = false;

  /**
   * Panel open/closed state. The navbar launcher icon and the Home page CTA
   * both need to open the floating panel, so the state lives here.
   */
  private readonly isOpenSubject = new BehaviorSubject<boolean>(false);
  readonly isOpen$: Observable<boolean> = this.isOpenSubject.asObservable();

  get isLoaded(): boolean {
    return this.loaded;
  }

  get isOpen(): boolean {
    return this.isOpenSubject.value;
  }

  /** True when the optional AI fallback is configured and switched on. */
  get isAiEnabled(): boolean {
    return this.apiService.isEnabled;
  }

  get aiModelName(): string {
    return this.apiService.modelName;
  }

  open(): void {
    this.isOpenSubject.next(true);
  }

  close(): void {
    this.isOpenSubject.next(false);
  }

  toggle(): void {
    this.isOpenSubject.next(!this.isOpenSubject.value);
  }

  /** Loads chatbot-responses.json once and keeps it in memory. */
  loadResponses(): Observable<ChatbotResponse[]> {
    return this.dataService.getChatbotResponses().pipe(
      tap((responses) => {
        this.responses = Array.isArray(responses) ? responses : [];
        this.loaded = true;
      }),
    );
  }

  /**
   * Pure keyword matching (Section 5.10).
   * Returns null when no keyword matched, so callers can decide what to do next.
   */
  matchKeyword(userInput: string): string | null {
    const text = (userInput ?? '').toLowerCase().trim();
    if (!text) {
      return null;
    }

    const match = this.responses.find((response) =>
      (response.keywords ?? []).some((keyword) => text.includes(keyword.toLowerCase())),
    );

    return match ? match.answer : null;
  }

  /**
   * Keyword-only answer, exactly as defined by the specification.
   * Kept for the offline path and for any code that wants no AI involvement.
   */
  getResponse(userInput: string): string {
    const text = (userInput ?? '').trim();
    if (!text) {
      return EMPTY_INPUT_RESPONSE;
    }
    return this.matchKeyword(text) ?? ChatbotService.FALLBACK_RESPONSE;
  }

  /**
   * Full pipeline used by the chat UI: local match first, AI fallback after.
   * Always emits a display-ready string.
   */
  ask(userInput: string, history: ChatMessage[] = []): Observable<string> {
    const text = (userInput ?? '').trim();
    if (!text) {
      return of(EMPTY_INPUT_RESPONSE);
    }

    return this.ensureLoaded().pipe(
      switchMap(() => {
        const localAnswer = this.matchKeyword(text);
        if (localAnswer) {
          return of(localAnswer);
        }

        if (!this.apiService.isEnabled) {
          return of(ChatbotService.FALLBACK_RESPONSE);
        }

        return this.apiService.ask(text, history).pipe(
          map((answer) => answer || API_UNAVAILABLE_RESPONSE),
          catchError(() => of(API_UNAVAILABLE_RESPONSE)),
        );
      }),
    );
  }

  /** Guarantees the JSON keyword list is in memory before matching. */
  private ensureLoaded(): Observable<ChatbotResponse[]> {
    if (this.loaded) {
      return of(this.responses);
    }
    return this.loadResponses();
  }
}

import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map, timeout } from 'rxjs/operators';

import { environment } from '../../../environments/environment';
import { API_UNAVAILABLE_RESPONSE, SITE_KNOWLEDGE } from '../data/site-knowledge';
import { ChatMessage } from '../models/chatbot-response.model';

interface ApiChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

/**
 * OPTIONAL AI layer for the chatbot.
 *
 * Section 5.10 of the requirements document specifies keyword matching with no
 * external AI API, so this service is only ever consulted as a FALLBACK after
 * the local keyword lookup found nothing. If the API is disabled, unreachable,
 * times out or returns an empty answer, the caller keeps the spec behaviour.
 *
 * Currently configured for Groq (`https://api.groq.com/openai/v1/chat/completions`)
 * which speaks the OpenAI chat-completions dialect.
 */
@Injectable({
  providedIn: 'root',
})
export class ChatbotApiService {
  private readonly http = inject(HttpClient);
  private readonly config = environment.chatbotApi;

  /** True only when the config is complete and explicitly enabled. */
  get isEnabled(): boolean {
    const { enabled, endpoint, apiKey, model } = this.config;
    return Boolean(enabled && endpoint && apiKey && model);
  }

  /** Model id, used by the UI to show which engine answered. */
  get modelName(): string {
    return this.config.model;
  }

  /**
   * Sends the question plus recent history to the API.
   * Always emits a user-facing string - it never throws, so the chat UI can
   * display the result directly.
   */
  ask(prompt: string, history: ChatMessage[] = []): Observable<string> {
    if (!this.isEnabled) {
      return of(API_UNAVAILABLE_RESPONSE);
    }

    const body = {
      model: this.config.model,
      messages: this.buildMessages(prompt, history),
      max_tokens: this.config.maxTokens,
      temperature: this.config.temperature,
      // Groq's GPT-OSS models are reasoning models: without this they can spend
      // the whole token budget on hidden reasoning and return empty content.
      ...(this.config.reasoningEffort ? { reasoning_effort: this.config.reasoningEffort } : {}),
    };

    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${this.config.apiKey}`,
    });

    return this.http.post<unknown>(this.config.endpoint, body, { headers }).pipe(
      timeout(this.config.timeoutMs),
      map((response) => this.extractAnswer(response)),
      map((answer) => (answer && answer.trim() ? answer.trim() : API_UNAVAILABLE_RESPONSE)),
      catchError((error: unknown) => {
        // eslint-disable-next-line no-console
        console.error('[ChatbotApiService] AI request failed, using local fallback.', error);
        return of(API_UNAVAILABLE_RESPONSE);
      }),
    );
  }

  /** System prompt (persona + guardrails) followed by the site overview and the chat history. */
  private buildMessages(prompt: string, history: ChatMessage[]): ApiChatMessage[] {
    const messages: ApiChatMessage[] = [
      {
        role: 'system',
        content: `${this.config.systemPrompt}\n\nUse the following website reference when answering:\n${SITE_KNOWLEDGE}`,
      },
    ];

    const recent = history.slice(-Math.max(0, this.config.historyTurns));
    for (const message of recent) {
      messages.push({
        role: message.sender === 'user' ? 'user' : 'assistant',
        content: message.text,
      });
    }

    messages.push({ role: 'user', content: prompt });
    return messages;
  }

  /**
   * Reads the answer out of common response shapes so the service works with
   * more than one provider without config changes.
   */
  private extractAnswer(response: unknown): string {
    if (typeof response === 'string') {
      return response;
    }
    if (!response || typeof response !== 'object') {
      return '';
    }

    const root = response as Record<string, any>;

    const choices = root['choices'];
    if (Array.isArray(choices) && choices.length > 0) {
      const first = choices[0] as Record<string, any>;
      const content = first?.['message']?.['content'] ?? first?.['text'];
      const text = this.asText(content);
      if (text) {
        return text;
      }
    }

    for (const key of ['reply', 'answer', 'response', 'output_text', 'content', 'message']) {
      const text = this.asText(root[key]);
      if (text) {
        return text;
      }
    }

    return '';
  }

  /** Content can be a string or an array of parts (some providers do that). */
  private asText(value: unknown): string {
    if (typeof value === 'string') {
      return value;
    }
    if (Array.isArray(value)) {
      return value
        .map((part) => (typeof part === 'string' ? part : this.asText((part as any)?.['text'])))
        .filter(Boolean)
        .join(' ');
    }
    if (value && typeof value === 'object') {
      return this.asText((value as Record<string, unknown>)['content']);
    }
    return '';
  }
}

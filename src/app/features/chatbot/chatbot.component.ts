import { animate, style, transition, trigger } from '@angular/animations';
import { Component, ElementRef, OnDestroy, OnInit, ViewChild, inject } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';

import { ChatMessage } from '../../core/models/chatbot-response.model';
import { ChatbotService } from '../../core/services/chatbot.service';

/** Section 10.5 - chatbot slide-up panel animation. */
export const chatbotSlideUp = trigger('chatbotSlideUp', [
  transition(':enter', [
    style({ opacity: '0', transform: 'translateY(24px) scale(0.98)' }),
    animate(
      '260ms cubic-bezier(0.16, 1, 0.3, 1)',
      style({ opacity: '1', transform: 'translateY(0) scale(1)' }),
    ),
  ]),
  transition(':leave', [
    animate('180ms ease-in', style({ opacity: '0', transform: 'translateY(16px) scale(0.98)' })),
  ]),
]);

const WELCOME_MESSAGE =
  'Hello! I am BudgetBee - the BudgetBasics assistant. Ask me anything about money, saving or this website.';

/**
 * Section 5.10 / Step 6 - global floating chatbot.
 * Rendered in AppComponent (no route of its own), so it is available on every
 * page. ChatbotService decides the content.
 */
@Component({
  selector: 'app-chatbot',
  standalone: false,
  templateUrl: './chatbot.component.html',
  styleUrl: './chatbot.component.scss',
  animations: [chatbotSlideUp],
})
export class ChatbotComponent implements OnInit, OnDestroy {
  private readonly chatbotService = inject(ChatbotService);
  private readonly destroy$ = new Subject<void>();

  @ViewChild('messageList') private messageList?: ElementRef<HTMLElement>;
  @ViewChild('messageInput') private messageInput?: ElementRef<HTMLInputElement>;

  readonly suggestedPrompts = this.chatbotService.suggestedPrompts;
  readonly disclaimer = this.chatbotService.disclaimer;

  readonly inputControl = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required],
  });

  messages: ChatMessage[] = [{ sender: 'bot', text: WELCOME_MESSAGE }];
  isOpen = false;
  isThinking = false;

  /** Guards against sending a second question while one is in flight. */
  private hasWelcomed = false;

  get isAiEnabled(): boolean {
    return this.chatbotService.isAiEnabled;
  }

  get engineLabel(): string {
    return this.isAiEnabled ? `AI + rules · ${this.chatbotService.aiModelName}` : 'Offline rules';
  }

  ngOnInit(): void {
    this.chatbotService.isOpen$.pipe(takeUntil(this.destroy$)).subscribe((isOpen) => {
      this.isOpen = isOpen;

      if (isOpen && !this.hasWelcomed) {
        this.hasWelcomed = true;
      }

      if (isOpen) {
        // Focus/scroll is only possible once the panel is in the DOM.
        window.setTimeout(() => this.messageInput?.nativeElement.focus());
        this.scrollToBottom();
      }
    });
  }

  toggle(): void {
    this.chatbotService.toggle();
  }

  close(): void {
    this.chatbotService.close();
  }

  onEscape(event: Event): void {
    event.stopPropagation();
    this.close();
  }

  /** Sends free text. Enter submits, Shift+Enter is not needed for a single-line input. */
  send(): void {
    const question = this.inputControl.value.trim();
    if (!question || this.isThinking) {
      return;
    }

    // History must NOT include the new message - the service appends the prompt itself.
    const history = [...this.messages];

    this.messages.push({ sender: 'user', text: question });
    this.inputControl.setValue('');
    this.isThinking = true;
    this.scrollToBottom();

    this.chatbotService
      .ask(question, history)
      .pipe(takeUntil(this.destroy$))
      .subscribe((answer) => {
        this.messages.push({ sender: 'bot', text: answer });
        this.isThinking = false;
        this.scrollToBottom();
      });
  }

  askSuggested(prompt: string): void {
    if (this.isThinking) {
      return;
    }
    this.inputControl.setValue(prompt);
    this.send();
  }

  private scrollToBottom(): void {
    window.setTimeout(() => {
      const element = this.messageList?.nativeElement;
      if (element) {
        element.scrollTop = element.scrollHeight;
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

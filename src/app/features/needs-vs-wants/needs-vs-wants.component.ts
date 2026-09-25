import { Component, OnInit, inject } from '@angular/core';

import { DataService } from '../../core/services/data.service';
import { SessionStorageService } from '../../core/services/session-storage.service';
import { NeedOrWant, NeedsWantsItem } from '../../core/models/needs-wants-item.model';

interface AnswerState {
  choice: NeedOrWant;
  correct: boolean;
}

const SCORE_KEY = 'budgetbasics_needs_wants_score';

/**
 * Section 5.4 - classify sample items as Need or Want, show feedback with an
 * explanation, and keep a score for the current session.
 */
@Component({
  selector: 'app-needs-vs-wants',
  standalone: false,
  templateUrl: './needs-vs-wants.component.html',
  styleUrl: './needs-vs-wants.component.scss',
})
export class NeedsVsWantsComponent implements OnInit {
  private readonly dataService = inject(DataService);
  private readonly sessionStorage = inject(SessionStorageService);

  items: NeedsWantsItem[] = [];
  answers: Record<number, AnswerState> = {};
  score = 0;

  /** Static examples shown next to the game. */
  readonly needExamples = [
    { icon: '🏠', label: 'Rent / Hostel' },
    { icon: '🍚', label: 'Food staples' },
    { icon: '🚌', label: 'Transport' },
    { icon: '📚', label: 'Books & fees' },
    { icon: '💊', label: 'Medicines' },
  ];

  readonly wantExamples = [
    { icon: '🍟', label: 'Snacks' },
    { icon: '📺', label: 'Streaming' },
    { icon: '👟', label: 'Fashion' },
    { icon: '🎮', label: 'Games' },
    { icon: '🍔', label: 'Eating out' },
  ];

  ngOnInit(): void {
    this.dataService.getNeedsWantsItems().subscribe((items) => {
      this.items = Array.isArray(items) ? items : [];
    });

    this.score = this.sessionStorage.get<number>(SCORE_KEY) ?? 0;
  }

  /** Compares the user's choice with the correct answer (Section 5.4). */
  classify(item: NeedsWantsItem, userChoice: NeedOrWant): void {
    if (this.isAnswered(item.id)) {
      return; // first answer counts - keeps the score honest
    }

    const correct = item.correctAnswer === userChoice;

    this.answers = {
      ...this.answers,
      [item.id]: { choice: userChoice, correct },
    };

    if (correct) {
      this.score += 1;
      this.sessionStorage.set(SCORE_KEY, this.score);
    }
  }

  isAnswered(id: number): boolean {
    return this.answers[id] !== undefined;
  }

  get answeredCount(): number {
    return Object.keys(this.answers).length;
  }

  get progressPercent(): number {
    return this.items.length === 0 ? 0 : (this.answeredCount / this.items.length) * 100;
  }

  get allAnswered(): boolean {
    return this.items.length > 0 && this.answeredCount === this.items.length;
  }

  resetGame(): void {
    this.answers = {};
    this.score = 0;
    this.sessionStorage.remove(SCORE_KEY);
  }
}

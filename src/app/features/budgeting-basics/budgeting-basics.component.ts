import { Component } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';

import { formatCurrency } from '../../shared/utils/currency.util';

interface ConceptCard {
  key: string;
  title: string;
  icon: string;
  description: string;
  example: string;
}

interface SampleBudgetRow {
  label: string;
  amount: number;
  type: 'needs' | 'wants' | 'savings';
}

interface QuizOption {
  value: string;
  label: string;
}

/** The correct answer for the knowledge check (20% of 12,000). */
const QUIZ_CORRECT_VALUE = '2400';

/**
 * Section 5.3 - Budgeting Basics.
 * Concept cards + a clearly labelled sample budget table + a knowledge check
 * that is graded on the client only (no backend, no data leaves the browser).
 */
@Component({
  selector: 'app-budgeting-basics',
  standalone: false,
  templateUrl: './budgeting-basics.component.html',
  styleUrl: './budgeting-basics.component.scss',
})
export class BudgetingBasicsComponent {
  readonly concepts: ConceptCard[] = [
    {
      key: 'income',
      title: 'Income',
      icon: '💵',
      description:
        'The money you receive - from an allowance, scholarship, internship or part-time job.',
      example: 'Monthly allowance Rs 15,000',
    },
    {
      key: 'fixed',
      title: 'Fixed Expenses',
      icon: '📌',
      description: 'Expenses that stay the same every month and are hard to avoid.',
      example: 'Hostel rent Rs 5,000',
    },
    {
      key: 'variable',
      title: 'Variable Expenses',
      icon: '📉',
      description: 'Expenses that go up or down from month to month.',
      example: 'Food and transport Rs 4,500',
    },
    {
      key: 'needs',
      title: 'Needs',
      icon: '🏠',
      description: 'Essential items that are hard to live without.',
      example: 'Rent, food, transport, books',
    },
    {
      key: 'wants',
      title: 'Wants',
      icon: '🎉',
      description: 'Optional items that add comfort but are not essential.',
      example: 'Streaming, snacks, shopping',
    },
    {
      key: 'savings',
      title: 'Savings',
      icon: '🐝',
      description: 'The money you do not spend - set aside for goals and emergencies.',
      example: '20% of income = Rs 3,000',
    },
  ];

  /** Section 5.3 sample budget object. */
  readonly sampleIncome = 15000;

  readonly sampleBudget: SampleBudgetRow[] = [
    { label: 'Rent / Hostel', amount: 5000, type: 'needs' },
    { label: 'Food', amount: 3000, type: 'needs' },
    { label: 'Transport', amount: 1500, type: 'needs' },
    { label: 'Savings', amount: 3000, type: 'savings' },
    { label: 'Wants', amount: 2500, type: 'wants' },
  ];

  readonly quizOptions: QuizOption[] = [
    { value: '1200', label: 'Rs 1,200' },
    { value: '2400', label: 'Rs 2,400' },
    { value: '3600', label: 'Rs 3,600' },
    { value: '6000', label: 'Rs 6,000' },
  ];

  /** Reactive FormControl drives the radio group (no data leaves the page). */
  readonly answerControl = new FormControl<string | null>(null, [Validators.required]);

  quizSubmitted = false;
  quizAnswered = false;
  quizIsCorrect = false;

  get sampleTotal(): number {
    return this.sampleBudget.reduce((sum, row) => sum + row.amount, 0);
  }

  get totalNeeds(): number {
    return this.sumByType('needs');
  }

  get totalWants(): number {
    return this.sumByType('wants');
  }

  get totalSavings(): number {
    return this.sumByType('savings');
  }

  /** Client-side comparison only - Section 5.3. */
  checkAnswer(): void {
    this.quizSubmitted = true;
    this.quizAnswered = false;

    if (this.answerControl.invalid) {
      this.answerControl.markAsTouched();
      return;
    }

    this.quizIsCorrect = this.answerControl.value === QUIZ_CORRECT_VALUE;
    this.quizAnswered = true;
  }

  resetQuiz(): void {
    this.answerControl.reset(null);
    this.quizSubmitted = false;
    this.quizAnswered = false;
    this.quizIsCorrect = false;
  }

  format(amount: number): string {
    return formatCurrency(amount);
  }

  private sumByType(type: SampleBudgetRow['type']): number {
    return this.sampleBudget
      .filter((row) => row.type === type)
      .reduce((sum, row) => sum + row.amount, 0);
  }
}

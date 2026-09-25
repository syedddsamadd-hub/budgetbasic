import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ValidationErrors, Validators } from '@angular/forms';

import { formatCurrency } from '../../shared/utils/currency.util';

/** Encouraging tips picked at random after each calculation (Section 5.6). */
const ENCOURAGING_TIPS = [
  'Great start! Saving a little every month makes a big difference. 🐝',
  'Keep going! Consistency is the real secret to saving. 💪',
  'Almost there! Try increasing your monthly contribution a little. 🚀',
  'Well done! Automating your savings is the easiest approach. ⭐',
];

export interface SavingsGoalResult {
  goalName: string;
  targetAmount: number;
  currentSavings: number;
  monthlyContribution: number;
  remainingAmount: number;
  estimatedMonths: number;
  progressPercent: number;
  goalAchieved: boolean;
}

/** Rejects NaN / Infinity so a bad value can never reach the calculation. */
function numericValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  if (value === null || value === undefined || value === '') {
    return null;
  }
  return Number.isFinite(Number(value)) ? null : { numeric: true };
}

/**
 * Section 5.6 - Savings Goals calculator.
 * remainingAmount  = targetAmount - currentSavings
 * estimatedMonths  = Math.ceil(remainingAmount / monthlyContribution)
 * progressPercent  = (currentSavings / targetAmount) * 100
 */
@Component({
  selector: 'app-savings-goals',
  standalone: false,
  templateUrl: './savings-goals.component.html',
  styleUrl: './savings-goals.component.scss',
})
export class SavingsGoalsComponent {
  private readonly fb = inject(FormBuilder);

  readonly form = this.fb.group({
    goalName: ['', [Validators.required, Validators.minLength(2)]],
    targetAmount: [null as number | null, [Validators.required, Validators.min(1), numericValidator]],
    currentSavings: [
      null as number | null,
      [Validators.required, Validators.min(0), numericValidator],
    ],
    monthlyContribution: [
      null as number | null,
      [Validators.required, Validators.min(1), numericValidator],
    ],
  });

  result: SavingsGoalResult | null = null;
  submitted = false;

  /** Progress bar animates from 0 to the calculated value. */
  progressBarWidth = 0;
  encouragingTip = ENCOURAGING_TIPS[0];

  get goalNameControl(): AbstractControl {
    return this.form.controls.goalName;
  }

  get targetAmountControl(): AbstractControl {
    return this.form.controls.targetAmount;
  }

  get currentSavingsControl(): AbstractControl {
    return this.form.controls.currentSavings;
  }

  get monthlyContributionControl(): AbstractControl {
    return this.form.controls.monthlyContribution;
  }

  calculateGoal(): void {
    this.submitted = true;
    this.result = null;
    this.progressBarWidth = 0;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const goalName = String(this.form.value.goalName ?? '').trim();
    const targetAmount = Number(this.form.value.targetAmount);
    const currentSavings = Number(this.form.value.currentSavings);
    const monthlyContribution = Number(this.form.value.monthlyContribution);

    // Defensive check - invalid values must never produce a misleading result.
    if (
      !Number.isFinite(targetAmount) ||
      !Number.isFinite(currentSavings) ||
      !Number.isFinite(monthlyContribution) ||
      targetAmount <= 0 ||
      currentSavings < 0 ||
      monthlyContribution <= 0
    ) {
      return;
    }

    const remainingAmount = Math.max(targetAmount - currentSavings, 0);
    const goalAchieved = currentSavings >= targetAmount;

    // Edge case: goal already reached -> 0 months, 100% progress.
    const estimatedMonths = goalAchieved ? 0 : Math.ceil(remainingAmount / monthlyContribution);
    const rawPercent = (currentSavings / targetAmount) * 100;
    const progressPercent = this.clampPercent(rawPercent);

    this.result = {
      goalName: goalName.length > 0 ? goalName : 'Your goal',
      targetAmount,
      currentSavings,
      monthlyContribution,
      remainingAmount,
      estimatedMonths,
      progressPercent,
      goalAchieved,
    };

    this.encouragingTip = this.pickTip(estimatedMonths, goalAchieved);

    setTimeout(() => {
      this.progressBarWidth = progressPercent;
    }, 60);
  }

  reset(): void {
    this.form.reset({
      goalName: '',
      targetAmount: null,
      currentSavings: null,
      monthlyContribution: null,
    });
    this.result = null;
    this.submitted = false;
    this.progressBarWidth = 0;
  }

  format(amount: number): string {
    return formatCurrency(amount);
  }

  private clampPercent(value: number): number {
    if (!Number.isFinite(value)) {
      return 0;
    }
    return Math.min(Math.max(value, 0), 100);
  }

  private pickTip(months: number, achieved: boolean): string {
    if (achieved) {
      return 'Goal already achieved! Now use this savings for your next goal or an emergency fund. 🎉';
    }
    if (months <= 3) {
      return 'Almost there! Only a few months left - keep the momentum going. 🚀';
    }
    if (months <= 12) {
      return 'Keep going! Your target is achievable within a year. 💪';
    }
    return ENCOURAGING_TIPS[Math.floor(Math.random() * ENCOURAGING_TIPS.length)];
  }
}

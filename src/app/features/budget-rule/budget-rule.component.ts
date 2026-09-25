import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ValidationErrors, Validators } from '@angular/forms';

import { formatCurrency } from '../../shared/utils/currency.util';

/** The three fixed percentages of the 50-30-20 rule. */
const NEEDS_PERCENT = 50;
const WANTS_PERCENT = 30;
const SAVINGS_PERCENT = 20;

export interface BudgetSplit {
  income: number;
  needs: number;
  wants: number;
  savings: number;
}

/**
 * Rejects anything that is not a usable number (letters, symbols, NaN).
 * The input is type="number" and additionally has Validators.min(1) + required.
 */
function numericValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  if (value === null || value === undefined || value === '') {
    return null; // "required" already covers this case
  }
  const parsed = Number(value);
  return Number.isFinite(parsed) ? null : { numeric: true };
}

/**
 * Section 5.5 - 50-30-20 budget rule calculator.
 * needsAmount = income * 0.50, wantsAmount = income * 0.30, savingsAmount = income * 0.20
 */
@Component({
  selector: 'app-budget-rule',
  standalone: false,
  templateUrl: './budget-rule.component.html',
  styleUrl: './budget-rule.component.scss',
})
export class BudgetRuleComponent {
  private readonly fb = inject(FormBuilder);

  readonly needsPercent = NEEDS_PERCENT;
  readonly wantsPercent = WANTS_PERCENT;
  readonly savingsPercent = SAVINGS_PERCENT;

  readonly form = this.fb.group({
    monthlyIncome: [
      null as number | null,
      [Validators.required, Validators.min(1), numericValidator],
    ],
  });

  result: BudgetSplit | null = null;

  /** Progress-bar widths animate from 0 to the target percentage. */
  needsBarWidth = 0;
  wantsBarWidth = 0;
  savingsBarWidth = 0;

  get monthlyIncomeControl(): AbstractControl {
    return this.form.controls.monthlyIncome;
  }

  /** True when the user pressed submit and the form is still invalid. */
  submitted = false;

  calculate(): void {
    this.submitted = true;
    this.result = null;
    this.resetBars();

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const income = Number(this.form.value.monthlyIncome);

    // Guard against any value that slipped through (NaN, Infinity, <= 0).
    if (!Number.isFinite(income) || income <= 0) {
      return;
    }

    this.result = {
      income,
      needs: (income * NEEDS_PERCENT) / 100,
      wants: (income * WANTS_PERCENT) / 100,
      savings: (income * SAVINGS_PERCENT) / 100,
    };

    // Let the DOM paint 0% first so the width transition is visible.
    setTimeout(() => {
      this.needsBarWidth = NEEDS_PERCENT;
      this.wantsBarWidth = WANTS_PERCENT;
      this.savingsBarWidth = SAVINGS_PERCENT;
    }, 60);
  }

  reset(): void {
    this.form.reset({ monthlyIncome: null });
    this.result = null;
    this.submitted = false;
    this.resetBars();
  }

  format(amount: number): string {
    return formatCurrency(amount);
  }

  private resetBars(): void {
    this.needsBarWidth = 0;
    this.wantsBarWidth = 0;
    this.savingsBarWidth = 0;
  }
}

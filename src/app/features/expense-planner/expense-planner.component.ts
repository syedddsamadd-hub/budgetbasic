import { Component, OnInit, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ValidationErrors, Validators } from '@angular/forms';

import { DataService } from '../../core/services/data.service';
import { SessionStorageService } from '../../core/services/session-storage.service';
import { Expense } from '../../core/models/expense.model';
import { formatCurrency } from '../../shared/utils/currency.util';

const EXPENSES_KEY = 'budgetbasics_expenses';
const SAMPLE_INCOME_KEY = 'budgetbasics_sample_income';
const DEFAULT_SAMPLE_INCOME = 15000;

/** Rejects NaN / Infinity so a bad value can never reach the total. */
function numericValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  if (value === null || value === undefined || value === '') {
    return null;
  }
  return Number.isFinite(Number(value)) ? null : { numeric: true };
}

/**
 * Section 5.7 - Expense Planner demonstration.
 * Entries live in component state and in sessionStorage only: they disappear
 * when the browser tab is closed and are never sent anywhere.
 */
@Component({
  selector: 'app-expense-planner',
  standalone: false,
  templateUrl: './expense-planner.component.html',
  styleUrl: './expense-planner.component.scss',
})
export class ExpensePlannerComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly dataService = inject(DataService);
  private readonly sessionStorage = inject(SessionStorageService);

  categories: string[] = [];
  expenses: Expense[] = [];
  editingId: number | null = null;
  submitted = false;

  /** Optional sample income used only for the "remaining balance" demo. */
  readonly sampleIncomeControl = this.fb.control<number | null>(DEFAULT_SAMPLE_INCOME, [
    Validators.min(0),
    numericValidator,
  ]);

  readonly form = this.fb.group({
    date: [this.todayIso(), [Validators.required]],
    category: ['', [Validators.required]],
    description: ['', [Validators.required, Validators.minLength(2)]],
    amount: [null as number | null, [Validators.required, Validators.min(1), numericValidator]],
  });

  get dateControl(): AbstractControl {
    return this.form.controls.date;
  }

  get categoryControl(): AbstractControl {
    return this.form.controls.category;
  }

  get descriptionControl(): AbstractControl {
    return this.form.controls.description;
  }

  get amountControl(): AbstractControl {
    return this.form.controls.amount;
  }

  /** Sum of every planned expense (session-only). */
  get totalExpenses(): number {
    return this.expenses.reduce((sum, expense) => sum + this.safeAmount(expense.amount), 0);
  }

  /** sampleIncome - totalExpenses, never a real bank balance. */
  get remainingBalance(): number {
    const income = this.safeAmount(this.sampleIncomeControl.value);
    return income - this.totalExpenses;
  }

  get isEditing(): boolean {
    return this.editingId !== null;
  }

  ngOnInit(): void {
    this.dataService.getExpenseCategories().subscribe((categories) => {
      this.categories = Array.isArray(categories) ? categories : [];
    });

    this.expenses = this.readExpenses();
    const storedIncome = this.sessionStorage.get<number>(SAMPLE_INCOME_KEY);
    if (typeof storedIncome === 'number' && Number.isFinite(storedIncome)) {
      this.sampleIncomeControl.setValue(storedIncome);
    }

    this.sampleIncomeControl.valueChanges.subscribe(() => {
      this.sessionStorage.set(SAMPLE_INCOME_KEY, this.safeAmount(this.sampleIncomeControl.value));
    });
  }

  /** Adds a new entry or saves the entry currently being edited. */
  submitExpense(): void {
    this.submitted = true;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const amount = Number(this.form.value.amount);
    const description = String(this.form.value.description ?? '').trim();

    // Defensive guard: invalid values never enter the list.
    if (!Number.isFinite(amount) || amount <= 0 || description.length < 2) {
      return;
    }

    const entry = {
      date: String(this.form.value.date ?? ''),
      category: String(this.form.value.category ?? ''),
      description,
      amount,
    };

    if (this.editingId !== null) {
      this.expenses = this.expenses.map((expense) =>
        expense.id === this.editingId ? { ...expense, ...entry } : expense,
      );
      this.editingId = null;
    } else {
      this.expenses = [...this.expenses, { id: Date.now(), ...entry }];
    }

    this.resetEntryForm();
    this.persist();
  }

  editExpense(id: number): void {
    const expense = this.expenses.find((item) => item.id === id);
    if (!expense) {
      return;
    }

    this.editingId = id;
    this.submitted = false;
    this.form.patchValue({
      date: expense.date,
      category: expense.category,
      description: expense.description,
      amount: expense.amount,
    });
  }

  cancelEdit(): void {
    this.editingId = null;
    this.resetEntryForm();
  }

  removeExpense(id: number): void {
    this.expenses = this.expenses.filter((expense) => expense.id !== id);
    if (this.editingId === id) {
      this.cancelEdit();
    }
    this.persist();
  }

  clearAll(): void {
    this.expenses = [];
    this.cancelEdit();
    this.persist();
  }

  format(amount: number): string {
    return formatCurrency(amount);
  }

  private resetEntryForm(): void {
    this.form.reset({
      date: this.todayIso(),
      category: '',
      description: '',
      amount: null,
    });
    this.submitted = false;
  }

  private persist(): void {
    this.sessionStorage.set(EXPENSES_KEY, this.expenses);
  }

  private readExpenses(): Expense[] {
    const stored = this.sessionStorage.get<Expense[]>(EXPENSES_KEY);
    if (!Array.isArray(stored)) {
      return [];
    }
    return stored.filter(
      (expense) =>
        expense !== null &&
        typeof expense.id === 'number' &&
        typeof expense.date === 'string' &&
        typeof expense.category === 'string' &&
        typeof expense.description === 'string' &&
        Number.isFinite(Number(expense.amount)),
    );
  }

  private safeAmount(value: number | null | undefined): number {
    const parsed = Number(value);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  }

  private todayIso(): string {
    const now = new Date();
    const offset = now.getTimezoneOffset();
    return new Date(now.getTime() - offset * 60_000).toISOString().slice(0, 10);
  }
}

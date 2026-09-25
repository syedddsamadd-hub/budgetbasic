/**
 * A single planned expense entry (session-only data - never sent anywhere).
 * Categories come from src/assets/data/expense-categories.json
 */
export interface Expense {
  id: number;
  date: string;
  category: string;
  description: string;
  amount: number;
}

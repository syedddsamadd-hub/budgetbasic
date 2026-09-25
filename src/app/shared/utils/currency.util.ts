/**
 * Formats a numeric amount for display.
 * All amounts in BudgetBasics are educational sample values - the app never
 * touches real money or a payment provider.
 */
const formatter = new Intl.NumberFormat('en-PK', {
  maximumFractionDigits: 0,
});

export function formatCurrency(value: number | null | undefined): string {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return 'Rs 0';
  }
  return `Rs ${formatter.format(Math.round(value))}`;
}

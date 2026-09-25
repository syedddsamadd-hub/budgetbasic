import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ValidationErrors, Validators } from '@angular/forms';

const STARS_ASCENDING = [1, 2, 3, 4, 5];

/**
 * TypeScript string inputs are never validated for whitespace by
 * Validators.required, so "   " would otherwise pass. This rejects it.
 */
function nonBlankValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  if (typeof value !== 'string' || value.length === 0) {
    return null; // "required" already covers the truly empty case
  }
  return value.trim().length === 0 ? { blank: true } : null;
}

/**
 * Section 5.12 - Feedback.
 * Client-side validation only. NOTHING is saved, stored or transmitted:
 * after a successful submit the form resets and a confirmation is shown.
 */
@Component({
  selector: 'app-feedback',
  standalone: false,
  templateUrl: './feedback.component.html',
  styleUrl: './feedback.component.scss',
})
export class FeedbackComponent {
  private readonly fb = inject(FormBuilder);

  readonly stars = STARS_ASCENDING;
  readonly maxRating = 5;
  readonly minCommentsLength = 10;

  readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), nonBlankValidator]],
    email: ['', [Validators.required, Validators.email]],
    // 0 means "not chosen yet"; Validators.min(1) blocks it.
    rating: [0, [Validators.min(1), Validators.max(5)]],
    comments: ['', [Validators.required, Validators.minLength(10), nonBlankValidator]],
  });

  submitted = false;

  /** Star highlighted by the mouse, used only for the visual preview. */
  hoverRating: number | null = null;

  /** Confirmation text - matches Section 5.12 exactly. */
  confirmationMessage = '';

  get nameControl(): AbstractControl {
    return this.form.controls.name;
  }

  get emailControl(): AbstractControl {
    return this.form.controls.email;
  }

  get ratingControl(): AbstractControl {
    return this.form.controls.rating;
  }

  get commentsControl(): AbstractControl {
    return this.form.controls.comments;
  }

  get commentsLength(): number {
    const value = this.commentsControl.value;
    return typeof value === 'string' ? value.length : 0;
  }

  /** How many stars should be painted gold right now. */
  get filledStars(): number {
    if (this.hoverRating !== null) {
      return this.hoverRating;
    }
    const value = Number(this.ratingControl.value);
    return Number.isFinite(value) ? value : 0;
  }

  clearHover(): void {
    this.hoverRating = null;
  }

  submit(): void {
    this.submitted = true;
    this.confirmationMessage = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    // Intentionally NOT persisted anywhere - no sessionStorage, no HTTP.
    this.confirmationMessage = 'Thank you for your feedback!';

    this.resetFields();
  }

  reset(): void {
    this.resetFields();
    this.confirmationMessage = '';
  }

  private resetFields(): void {
    this.form.reset({
      name: '',
      email: '',
      rating: 0,
      comments: '',
    });
    this.submitted = false;
    this.hoverRating = null;
  }
}

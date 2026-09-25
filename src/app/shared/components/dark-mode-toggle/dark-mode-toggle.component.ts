import { Component, inject } from '@angular/core';
import { map } from 'rxjs';

import { DarkModeService } from '../../../core/services/dark-mode.service';

/**
 * Section 7 / Section 10.4 - sun/moon button that toggles dark mode.
 * The icon rotates on every toggle (Section 10.5).
 */
@Component({
  selector: 'app-dark-mode-toggle',
  standalone: false,
  templateUrl: './dark-mode-toggle.component.html',
  styleUrl: './dark-mode-toggle.component.scss',
})
export class DarkModeToggleComponent {
  private readonly darkModeService = inject(DarkModeService);

  readonly isDark$ = this.darkModeService.isDark$;
  readonly label$ = this.isDark$.pipe(
    map((isDark) => (isDark ? 'Switch to light mode' : 'Switch to dark mode')),
  );

  toggle(): void {
    this.darkModeService.toggle();
  }
}

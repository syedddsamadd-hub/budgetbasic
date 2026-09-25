import { Component, inject } from '@angular/core';

import { VisitorCounterService } from '../../../core/services/visitor-counter.service';

/**
 * Section 7 - shows the simulated visitor count coming from
 * VisitorCounterService (localStorage only, never a backend).
 */
@Component({
  selector: 'app-visitor-counter',
  standalone: false,
  templateUrl: './visitor-counter.component.html',
  styleUrl: './visitor-counter.component.scss',
})
export class VisitorCounterComponent {
  private readonly visitorCounterService = inject(VisitorCounterService);

  readonly count$ = this.visitorCounterService.count$;
}

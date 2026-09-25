import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { animate, style, transition, trigger } from '@angular/animations';
import { Subject, filter, takeUntil } from 'rxjs';

/**
 * Application shell (Section 5.1):
 *   <app-navbar> + <router-outlet> + <app-footer> + <app-back-to-top> + <app-chatbot>
 * plus the route fade transition from Section 10.5.
 */
@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  animations: [
    trigger('routeAnim', [
      transition('* => *', [style({ opacity: 0 }), animate('250ms ease-out', style({ opacity: 1 }))]),
    ]),
  ],
})
export class AppComponent {
  /** Changes on every navigation - drives the fade transition. */
  routeState = 'root';

  private readonly destroy$ = new Subject<void>();

  constructor(private readonly router: Router) {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntil(this.destroy$),
      )
      .subscribe((event) => {
        this.routeState = event.urlAfterRedirects;
      });
  }
}

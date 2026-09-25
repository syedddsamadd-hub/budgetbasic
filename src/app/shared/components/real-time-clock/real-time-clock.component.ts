import { Component, OnDestroy, OnInit } from '@angular/core';

/**
 * Section 7 - live date/time display.
 * Uses `setInterval(() => this.now = new Date(), 1000)` and always clears the
 * interval in ngOnDestroy so no timer leaks between page views.
 */
@Component({
  selector: 'app-real-time-clock',
  standalone: false,
  templateUrl: './real-time-clock.component.html',
  styleUrl: './real-time-clock.component.scss',
})
export class RealTimeClockComponent implements OnInit, OnDestroy {
  now = new Date();

  private timerId?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    this.now = new Date();
    this.timerId = setInterval(() => {
      this.now = new Date();
    }, 1000);
  }

  ngOnDestroy(): void {
    if (this.timerId !== undefined) {
      clearInterval(this.timerId);
      this.timerId = undefined;
    }
  }

  get dateText(): string {
    return this.now.toLocaleDateString(undefined, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }

  get timeText(): string {
    return this.now.toLocaleTimeString(undefined, {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  }
}

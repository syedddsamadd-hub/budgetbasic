import { Component, HostListener } from '@angular/core';

/** How many pixels the user must scroll before the button appears. */
const SCROLL_THRESHOLD = 300;

/**
 * Section 7 / Section 10.5 - fixed button that fades in after 300px of scroll
 * and smooth-scrolls back to the top.
 */
@Component({
  selector: 'app-back-to-top',
  standalone: false,
  templateUrl: './back-to-top.component.html',
  styleUrl: './back-to-top.component.scss',
})
export class BackToTopComponent {
  isVisible = false;

  @HostListener('window:scroll')
  onWindowScroll(): void {
    const offset = window.scrollY ?? document.documentElement.scrollTop ?? 0;
    this.isVisible = offset > SCROLL_THRESHOLD;
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

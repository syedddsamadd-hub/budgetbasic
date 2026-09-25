import { Directive, ElementRef, Input, OnDestroy, OnInit } from '@angular/core';

/**
 * Section 10.5 - "Fade-in + slide-up when a section enters the viewport".
 *
 * Usage:
 *   <div appScrollReveal>...</div>
 *   <div appScrollReveal [revealDelay]="120">...</div>
 *
 * The element starts hidden (`.reveal`) and gets `.reveal-visible` as soon as
 * it enters the viewport. If IntersectionObserver is unavailable the content is
 * shown immediately so nothing is ever hidden from the user.
 */
@Directive({
  selector: '[appScrollReveal]',
  standalone: false,
})
export class ScrollRevealDirective implements OnInit, OnDestroy {
  /** Optional stagger delay in milliseconds. */
  @Input() revealDelay = 0;

  private observer?: IntersectionObserver;

  constructor(private readonly elementRef: ElementRef<HTMLElement>) {}

  ngOnInit(): void {
    const element = this.elementRef.nativeElement;

    if (typeof IntersectionObserver === 'undefined') {
      element.classList.add('reveal-visible');
      return;
    }

    element.classList.add('reveal');

    if (this.revealDelay > 0) {
      element.style.transitionDelay = `${this.revealDelay}ms`;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            element.classList.add('reveal-visible');
            this.observer?.unobserve(element);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    this.observer.observe(element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}

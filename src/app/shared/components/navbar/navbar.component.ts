import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { Subject, filter, takeUntil } from 'rxjs';

import { ChatbotService } from '../../../core/services/chatbot.service';

interface NavLink {
  label: string;
  path: string;
}

/** Required slack (px) between the links row content and the row's edges. */
const FIT_GAP_PX = 16;
/** Vertical gap between the More button and its dropdown panel. */
const MORE_PANEL_GAP_PX = 10;

/**
 * Section 10.4 - sticky navbar: logo left, nav links, active-link underline
 * animation, dark-mode toggle, chatbot launcher, search shortcut and a
 * slide-in mobile drawer with the links stacked vertically.
 *
 * Desktop-link fitting (medium screens): on lg-and-wider screens the inline
 * links row is measured with a ResizeObserver. Trailing links that no longer
 * fit between the logo and the action icons are hidden from the row
 * (`.nav-off`) and shown inside the "More" dropdown instead, so the navbar
 * degrades smoothly instead of wrapping onto a second line or overflowing.
 *
 * Note: this app runs zoneless (no zone.js), so all state that the template
 * renders is either a signal or mutated from an Angular event binding -
 * both schedule change detection on their own.
 */
@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarComponent implements AfterViewInit, OnDestroy {
  private readonly router = inject(Router);
  private readonly chatbotService = inject(ChatbotService);
  private readonly destroy$ = new Subject<void>();

  /** Link order exactly as listed in Section 10.4. */
  readonly navLinks: NavLink[] = [
    { label: 'Home', path: '/' },
    { label: 'Budgeting Basics', path: '/budgeting-basics' },
    { label: 'Needs vs Wants', path: '/needs-vs-wants' },
    { label: '50-30-20 Rule', path: '/budget-rule' },
    { label: 'Savings Goals', path: '/savings-goals' },
    { label: 'Expense Planner', path: '/expense-planner' },
    { label: 'Money Mistakes', path: '/money-mistakes' },
    { label: 'Infographics', path: '/infographics' },
    { label: 'About Us', path: '/about-us' },
    { label: 'Feedback', path: '/feedback' },
    { label: 'Contact Us', path: '/contact-us' },
  ];

  /** Links hidden from the inline row and shown inside the More dropdown. */
  readonly overflowLinks = signal<ReadonlyArray<NavLink>>([]);

  isMenuOpen = false;
  isScrolled = false;
  /** Zoneless-safe: signal so the More panel always re-renders on change. */
  readonly isMoreOpen = signal(false);

  @ViewChild('navList') private navList?: ElementRef<HTMLUListElement>;
  @ViewChild('moreButton') private moreButton?: ElementRef<HTMLButtonElement>;
  @ViewChild('morePanel') private morePanel?: ElementRef<HTMLDivElement>;

  private resizeObserver?: ResizeObserver;

  constructor() {
    this.onWindowScroll();

    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntil(this.destroy$),
      )
      .subscribe(() => {
        this.closeMenu();
        this.isMoreOpen.set(false);
      });
  }

  ngAfterViewInit(): void {
    this.setupFitDetection();
  }

  ngOnDestroy(): void {
    this.resizeObserver?.disconnect();
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Observes the inline links row and recomputes the fit whenever its size
   * changes: viewport resize, the logo appearing, and so on. Web fonts
   * swapping in later change the link widths WITHOUT changing the row's size,
   * so `document.fonts.ready` triggers one extra pass as well.
   */
  private setupFitDetection(): void {
    if (typeof ResizeObserver === 'undefined') {
      return; // Very old browser: keep every link visible, no dropdown.
    }

    this.resizeObserver = new ResizeObserver(() => this.updateFit());
    this.resizeObserver.observe(this.navList?.nativeElement ?? document.body);

    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready
        .then(() => this.updateFit())
        .catch(() => undefined);
    }
  }

  /**
   * Measures the natural width of every link plus the More button, then hides
   * as many trailing links as needed so the row fits the available space.
   * Measurement and class toggling are done synchronously on the DOM so
   * consecutive ResizeObserver ticks always see a consistent state; the
   * signal only feeds the More dropdown's content afterwards.
   */
  private updateFit(): void {
    const list = this.navList?.nativeElement;
    if (!list) {
      return;
    }

    const linkItems = Array.from(list.querySelectorAll<HTMLLIElement>('li[data-nav-link]'));
    const moreItem = list.querySelector<HTMLLIElement>('li[data-nav-more]');
    if (linkItems.length === 0 || !moreItem) {
      return;
    }

    // 1) Reveal everything (links + More button) to get natural widths. The
    //    row is flex-1, so revealing overflow content does not change its
    //    clientWidth and therefore does not re-trigger this observer.
    linkItems.forEach((item) => item.classList.remove('nav-off'));
    moreItem.classList.remove('nav-off');

    const available = list.clientWidth;
    const firstLeft = linkItems[0].offsetLeft;
    const moreWidth = moreItem.offsetWidth;
    const widthOfFirst = (count: number): number =>
      count === 0
        ? 0
        : linkItems[count - 1].offsetLeft + linkItems[count - 1].offsetWidth - firstLeft;

    // 2) How many leading links fit? All of them; otherwise as many as leave
    //    room for the More button itself (never fewer than one).
    let visible = linkItems.length;
    if (widthOfFirst(visible) > available - FIT_GAP_PX) {
      visible = 0;
      for (let count = linkItems.length - 1; count >= 1; count -= 1) {
        if (widthOfFirst(count) + moreWidth <= available - FIT_GAP_PX) {
          visible = count;
          break;
        }
      }
    }

    // 3) Apply the result to the DOM and the dropdown state.
    linkItems.forEach((item, index) => item.classList.toggle('nav-off', index >= visible));
    moreItem.classList.toggle('nav-off', visible >= linkItems.length);

    this.overflowLinks.set(this.navLinks.slice(visible));
    if (visible >= this.navLinks.length) {
      this.isMoreOpen.set(false);
    }
  }

  /** Adds the drop shadow once the page is scrolled (Section 10.4). */
  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.isScrolled = (window.scrollY ?? document.documentElement.scrollTop ?? 0) > 8;
  }

  toggleMore(event: Event): void {
    event.stopPropagation();
    this.isMoreOpen.update((open) => !open);
    if (this.isMoreOpen()) {
      this.positionMorePanel();
    }
  }

  /**
   * Pins the More panel under the More button. The panel lives OUTSIDE the
   * <header> (siblings of it, like the mobile drawer) because the header's
   * overflow: hidden + backdrop-filter would clip a dropdown rendered inside.
   * The header is sticky, so the button keeps its viewport position while
   * scrolling; only a window resize needs a re-position.
   */
  private positionMorePanel(): void {
    const button = this.moreButton?.nativeElement;
    const panel = this.morePanel?.nativeElement;
    if (!button || !panel) {
      return;
    }

    const rect = button.getBoundingClientRect();
    panel.style.top = `${rect.bottom + MORE_PANEL_GAP_PX}px`;
    panel.style.right = `${Math.max(window.innerWidth - rect.right, 8)}px`;
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    if (this.isMoreOpen()) {
      this.positionMorePanel();
    }
  }

  /** Clicking anywhere outside the More panel closes it. */
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    if (!this.isMoreOpen()) {
      return;
    }
    const target = event.target as HTMLElement | null;
    if (!target?.closest('[data-more-root]')) {
      this.isMoreOpen.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.isMoreOpen.set(false);
    this.closeMenu();
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }

  openChatbot(): void {
    this.chatbotService.open();
  }
}

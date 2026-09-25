import { Component, HostListener, OnDestroy, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { Subject, filter, takeUntil } from 'rxjs';

import { ChatbotService } from '../../../core/services/chatbot.service';

interface NavLink {
  label: string;
  path: string;
}

/**
 * Section 10.4 - sticky navbar: logo left, nav links, active-link underline
 * animation, dark-mode toggle, chatbot launcher, search shortcut and a
 * slide-in mobile drawer with the links stacked vertically.
 */
@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent implements OnDestroy {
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
    { label: 'Feedback', path: '/feedback' },
    { label: 'Contact Us', path: '/contact-us' },
  ];

  isMenuOpen = false;
  isScrolled = false;

  constructor() {
    this.onWindowScroll();

    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntil(this.destroy$),
      )
      .subscribe(() => this.closeMenu());
  }

  /** Adds the drop shadow once the page is scrolled (Section 10.4). */
  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.isScrolled = (window.scrollY ?? document.documentElement.scrollTop ?? 0) > 8;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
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

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

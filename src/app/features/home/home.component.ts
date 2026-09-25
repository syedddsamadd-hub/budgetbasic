import { Component, OnInit, afterNextRender, inject, signal } from '@angular/core';
import { animate, state, style, transition, trigger } from '@angular/animations';

import { ChatbotService } from '../../core/services/chatbot.service';
import { DataService } from '../../core/services/data.service';
import { Infographic } from '../../core/models/infographic.model';
import { Mistake } from '../../core/models/mistake.model';
import { Tip } from '../../core/models/tip.model';
import { expandCollapse } from '../../shared/animations/accordion.animation';

interface ModuleCard {
  title: string;
  description: string;
  icon: string;
  path: string;
  /** Colour accent taken from the Section 10.1 palette. */
  accentColor: string;
}

interface HowItWorksStep {
  number: number;
  title: string;
  description: string;
  icon: string;
}

/** How many items each preview strip shows. */
const TIP_COUNT = 4;
const INFOGRAPHIC_COUNT = 3;
const MISTAKE_COUNT = 2;

/**
 * Section 5.2 + Section 10.3 - the Home page is ONE single scrolling page:
 * Hero -> Quick Stats -> Featured Tips -> Explore Modules -> How It Works ->
 * Infographics Preview -> Money Mistakes Preview -> Final CTA (then the global footer).
 */
@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  animations: [
    expandCollapse,
    // Hero illustration entrance. `heroReady` flips from false -> true after
    // the first render, so this transition runs every time the Home view is
    // (re)created - i.e. on each navigation back to the home page.
    trigger('heroIllustration', [
      state('hidden', style({ opacity: 0, transform: 'translateY(24px) scale(0.97)' })),
      state('shown', style({ opacity: 1, transform: 'translateY(0) scale(1)' })),
      transition('hidden => shown', [
        animate('700ms 150ms ease-out', style({ opacity: 1, transform: 'translateY(0) scale(1)' })),
      ]),
    ]),
  ],
})
export class HomeComponent implements OnInit {
  private readonly dataService = inject(DataService);
  private readonly chatbotService = inject(ChatbotService);

  /** Respect users who prefer reduced motion - skip the entrance animation. */
  readonly prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /**
   * Drives the hero illustration entrance. Starts hidden (unless the user
   * prefers reduced motion) and flips to shown right after the first render,
   * so the animation replays on every visit to the home page.
   *
   * A signal is used deliberately: this app runs zoneless (no zone.js in
   * angular.json), so a plain setTimeout would not trigger change detection.
   */
  readonly heroReady = signal(this.prefersReducedMotion);

  featuredTips: Tip[] = [];
  infographicPreview: Infographic[] = [];
  mistakePreview: Mistake[] = [];
  expandedMistakeId: number | null = null;

  /** Section 10.3 (section 4) - the six learning modules. */
  readonly modules: ModuleCard[] = [
    {
      title: 'Budgeting Basics',
      description: 'Understand income, fixed and variable expenses.',
      icon: '📘',
      path: '/budgeting-basics',
      accentColor: '#166534',
    },
    {
      title: 'Needs vs Wants',
      description: 'Tell the difference between essential and optional spending.',
      icon: '⚖️',
      path: '/needs-vs-wants',
      accentColor: '#3b82f6',
    },
    {
      title: '50-30-20 Rule',
      description: 'Split your income into three smart parts.',
      icon: '🥧',
      path: '/budget-rule',
      accentColor: '#22c55e',
    },
    {
      title: 'Savings Goals',
      description: 'Set a target and estimate the time to reach it.',
      icon: '🎯',
      path: '/savings-goals',
      accentColor: '#f59e0b',
    },
    {
      title: 'Expense Planner',
      description: 'Record your expenses and see the total.',
      icon: '🧾',
      path: '/expense-planner',
      accentColor: '#3b82f6',
    },
    {
      title: 'Money Mistakes',
      description: 'Spot common mistakes and fix them.',
      icon: '⚠️',
      path: '/money-mistakes',
      accentColor: '#ef4444',
    },
  ];

  /** Section 10.3 (section 5) - three steps. */
  readonly steps: HowItWorksStep[] = [
    {
      number: 1,
      title: 'Learn Concepts',
      description: 'Build your foundation with Budgeting Basics and Needs vs Wants.',
      icon: '📖',
    },
    {
      number: 2,
      title: 'Try Calculators',
      description: 'Use the 50-30-20, Savings Goals and Expense Planner tools.',
      icon: '🧮',
    },
    {
      number: 3,
      title: 'Build Habits',
      description: 'Turn small daily habits into permanent savings.',
      icon: '🌱',
    },
  ];

  constructor() {
    // Runs after the first render, so the hidden -> shown transition always
    // fires - including on every navigation back to the Home route.
    afterNextRender(() => this.heroReady.set(true));
  }

  ngOnInit(): void {
    this.dataService.getTips().subscribe((tips) => {
      this.featuredTips = tips.slice(0, TIP_COUNT);
    });

    this.dataService.getInfographics().subscribe((infographics) => {
      this.infographicPreview = infographics.slice(0, INFOGRAPHIC_COUNT);
    });

    this.dataService.getMistakes().subscribe((mistakes) => {
      this.mistakePreview = mistakes.slice(0, MISTAKE_COUNT);
    });
  }

  toggleMistake(id: number): void {
    this.expandedMistakeId = this.expandedMistakeId === id ? null : id;
  }

  isMistakeOpen(id: number): boolean {
    return this.expandedMistakeId === id;
  }

  openChatbot(): void {
    this.chatbotService.open();
  }

  /** Sends every tip card to the page that explains it (Section 5.2). */
  tipLink(tip: Tip): string {
    switch (tip.category) {
      case 'Saving':
      case 'Goals':
        return '/savings-goals';
      case 'Budgeting':
        return '/budget-rule';
      case 'Expenses':
        return '/expense-planner';
      case 'Needs':
        return '/needs-vs-wants';
      case 'Infographics':
        return '/infographics';
      default:
        return '/budgeting-basics';
    }
  }
}

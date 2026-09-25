import { Component } from '@angular/core';

interface RecoveryLink {
  icon: string;
  title: string;
  description: string;
  path: string;
}

/**
 * Section 8 - wildcard route (404).
 * Instead of leaving the user stuck on a bad URL, useful pages are offered directly.
 */
@Component({
  selector: 'app-page-not-found',
  standalone: false,
  templateUrl: './page-not-found.component.html',
  styleUrl: './page-not-found.component.scss',
})
export class PageNotFoundComponent {
  readonly recoveryLinks: RecoveryLink[] = [
    {
      icon: '🏠',
      title: 'Home',
      description: 'An overview of the hero, quick stats and all modules.',
      path: '/',
    },
    {
      icon: '🔍',
      title: 'Search',
      description: 'Find content by keyword or topic chips.',
      path: '/search',
    },
    {
      icon: '🧮',
      title: '50-30-20 Rule',
      description: 'Split income into needs, wants and savings.',
      path: '/budget-rule',
    },
    {
      icon: '📄',
      title: 'Sitemap',
      description: 'See the complete list of all pages.',
      path: '/sitemap',
    },
  ];
}

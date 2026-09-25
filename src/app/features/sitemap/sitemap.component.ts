import { Component } from '@angular/core';

interface SitemapPage {
  icon: string;
  title: string;
  path: string;
  description: string;
  /** Optional short tag shown next to the title, e.g. "Calculator". */
  badge?: string;
}

interface SitemapGroup {
  icon: string;
  title: string;
  description: string;
  pages: SitemapPage[];
}

/**
 * Section 8 - Sitemap.
 * One card per route, organised into groups. This list matches the
 * Section 4.1 routing table, so no route is missed.
 */
@Component({
  selector: 'app-sitemap',
  standalone: false,
  templateUrl: './sitemap.component.html',
  styleUrl: './sitemap.component.scss',
})
export class SitemapComponent {
  readonly groups: SitemapGroup[] = [
    {
      icon: '📚',
      title: 'Learn the basics',
      description: 'Concept pages that explain the foundations of budgeting.',
      pages: [
        {
          icon: '🏠',
          title: 'Home',
          path: '/',
          description: 'One-page overview: hero, quick stats, featured tips and a modules grid.',
        },
        {
          icon: '📘',
          title: 'Budgeting Basics',
          path: '/budgeting-basics',
          description: 'What a budget is, the income and expenses cycle, and a sample student budget.',
        },
        {
          icon: '⚖️',
          title: 'Needs vs Wants',
          path: '/needs-vs-wants',
          description: 'Tell essential and optional spending apart with interactive practice.',
          badge: 'Interactive',
        },
        {
          icon: '❌',
          title: 'Money Mistakes',
          path: '/money-mistakes',
          description: 'Common mistakes, scenarios and corrective actions (accordion).',
        },
      ],
    },
    {
      icon: '🧮',
      title: 'Calculators',
      description: 'Reactive-Forms-based tools - all results are educational estimates.',
      pages: [
        {
          icon: '🧮',
          title: '50-30-20 Rule',
          path: '/budget-rule',
          description: 'Split income into needs, wants and savings.',
          badge: 'Calculator',
        },
        {
          icon: '🎯',
          title: 'Savings Goals',
          path: '/savings-goals',
          description: 'Plan with a target amount, a deadline and monthly saving.',
          badge: 'Calculator',
        },
        {
          icon: '🧾',
          title: 'Expense Planner',
          path: '/expense-planner',
          description: 'Log monthly expenses by category and see the total and the remainder.',
          badge: 'Calculator',
        },
      ],
    },
    {
      icon: '🖼️',
      title: 'Visual & search',
      description: 'For finding content and viewing visuals.',
      pages: [
        {
          icon: '🖼️',
          title: 'Infographics Gallery',
          path: '/infographics',
          description: 'A grid of budgeting visuals with captions and alt text.',
        },
        {
          icon: '🔍',
          title: 'Search',
          path: '/search',
          description: 'Filter tips, mistakes and infographics by keyword, topic chips and sorting.',
          badge: 'Interactive',
        },
        {
          icon: '🐝',
          title: 'AI Chatbot',
          path: '/',
          description: 'A floating widget - opens on every page from the robot icon in the navbar.',
          badge: 'Everywhere',
        },
      ],
    },
    {
      icon: 'ℹ️',
      title: 'About & support',
      description: 'Project information and ways to get in touch.',
      pages: [
        {
          icon: 'ℹ️',
          title: 'About Us',
          path: '/about-us',
          description: "The website's purpose, team and data-transparency details.",
        },
        {
          icon: '✉️',
          title: 'Contact Us',
          path: '/contact-us',
          description: 'Email, phone, social links and links to common questions.',
        },
        {
          icon: '💬',
          title: 'Feedback',
          path: '/feedback',
          description: 'A rating and comments form - data stays in the browser only.',
          badge: 'Form',
        },
        {
          icon: '📄',
          title: 'Sitemap',
          path: '/sitemap',
          description: 'This very page - the complete list of routes.',
        },
      ],
    },
  ];

  get totalPages(): number {
    return this.groups.reduce((total, group) => total + group.pages.length, 0);
  }
}

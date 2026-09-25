import { Component } from '@angular/core';

interface FooterLink {
  label: string;
  path: string;
}

interface SocialLink {
  label: string;
  url: string;
  icon: string;
}

/**
 * Section 10.3 (section 9) - footer with 4 columns:
 * logo + tagline, quick links, legal/disclaimer, contact + social.
 * Also hosts the visitor counter and the real-time clock (Section 7).
 */
@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly year = new Date().getFullYear();

  readonly quickLinks: FooterLink[] = [
    { label: 'Home', path: '/' },
    { label: 'Budgeting Basics', path: '/budgeting-basics' },
    { label: 'Needs vs Wants', path: '/needs-vs-wants' },
    { label: '50-30-20 Rule', path: '/budget-rule' },
    { label: 'Savings Goals', path: '/savings-goals' },
    { label: 'Expense Planner', path: '/expense-planner' },
    { label: 'About Us', path: '/about-us' },
  ];

  readonly moreLinks: FooterLink[] = [
    { label: 'Money Mistakes', path: '/money-mistakes' },
    { label: 'Infographics', path: '/infographics' },
    { label: 'Search', path: '/search' },
    { label: 'Feedback', path: '/feedback' },
    { label: 'Contact Us', path: '/contact-us' },
    { label: 'Sitemap', path: '/sitemap' },
  ];

  readonly contact = {
    email: 'hello@budgetbasics.edu',
    phone: '+92 300 000 0000',
    location: 'Karachi, Pakistan',
  };

  /** Demo links - this educational project has no live social accounts. */
  readonly socials: SocialLink[] = [
    { label: 'Facebook', url: 'https://www.facebook.com', icon: 'f' },
    { label: 'Instagram', url: 'https://www.instagram.com', icon: '◎' },
    { label: 'YouTube', url: 'https://www.youtube.com', icon: '▶' },
  ];
}

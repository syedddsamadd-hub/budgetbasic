import { Component } from '@angular/core';

interface ContactMethod {
  icon: string;
  label: string;
  value: string;
  /** Empty string when the value is plain text (location) and not clickable. */
  href: string;
  note: string;
  /** Accessible description for the link. */
  ariaLabel: string;
}

interface SocialLink {
  label: string;
  handle: string;
  url: string;
  icon: string;
}

interface SupportTopic {
  icon: string;
  title: string;
  description: string;
  path: string;
  cta: string;
}

/**
 * Section 5.12 - Contact Us.
 * Static information only: email, phone number, location and social links.
 * There is no form or message-sending backend here - nothing is transmitted.
 */
@Component({
  selector: 'app-contact-us',
  standalone: false,
  templateUrl: './contact-us.component.html',
  styleUrl: './contact-us.component.scss',
})
export class ContactUsComponent {
  readonly contactMethods: ContactMethod[] = [
    {
      icon: '✉️',
      label: 'Email',
      value: 'hello@budgetbasics.edu',
      href: 'mailto:hello@budgetbasics.edu',
      note: 'The best way to send a question, suggestion or correction.',
      ariaLabel: 'Email BudgetBasics at hello@budgetbasics.edu',
    },
    {
      icon: '📞',
      label: 'Phone',
      value: '+92 300 000 0000',
      href: 'tel:+923000000000',
      note: 'This is a demo number - this educational project does not receive calls.',
      ariaLabel: 'Call BudgetBasics on the demo number +92 300 000 0000',
    },
    {
      icon: '📍',
      label: 'Location',
      value: 'Karachi, Pakistan',
      href: '',
      note: 'The project is online - there is no physical office or visiting hours.',
      ariaLabel: '',
    },
    {
      icon: '⏱️',
      label: 'Response Time',
      value: '2 – 3 working days',
      href: '',
      note: 'Because this is a student team, a quick reply is not guaranteed.',
      ariaLabel: '',
    },
  ];

  /** Demo links - this project has no real social accounts. */
  readonly socials: SocialLink[] = [
    { label: 'Facebook', handle: '@budgetbasics', url: 'https://www.facebook.com', icon: 'f' },
    { label: 'Instagram', handle: '@budgetbasics', url: 'https://www.instagram.com', icon: '◎' },
    { label: 'YouTube', handle: 'BudgetBasics', url: 'https://www.youtube.com', icon: '▶' },
  ];

  /** Common questions that are often answered inside the modules themselves. */
  readonly supportTopics: SupportTopic[] = [
    {
      icon: '🧮',
      title: 'How do the calculators work?',
      description: 'The formula is explained in two lines on the 50-30-20 Calculator page.',
      path: '/budget-rule',
      cta: 'Open 50-30-20',
    },
    {
      icon: '📊',
      title: 'Where is the data stored?',
      description: "Only in your browser's sessionStorage - it is cleared when you close the page.",
      path: '/about-us',
      cta: 'Read transparency',
    },
    {
      icon: '🔍',
      title: 'Looking for a topic?',
      description: 'Filter content by keyword or topic chips on the Search page.',
      path: '/search',
      cta: 'Go to search',
    },
    {
      icon: '🐝',
      title: 'A suggestion or complaint?',
      description: 'You can send a rating and comments through the feedback form (locally only).',
      path: '/feedback',
      cta: 'Give feedback',
    },
  ];

  /** Copy helper - for convenience only, no network call. */
  copied = '';

  async copy(value: string): Promise<void> {
    if (!value) {
      return;
    }
    try {
      await navigator.clipboard?.writeText(value);
      this.copied = value;
      window.setTimeout(() => {
        if (this.copied === value) {
          this.copied = '';
        }
      }, 2000);
    } catch {
      // The Clipboard API is not available (permissions / http), so the link itself stays clickable.
      this.copied = '';
    }
  }
}

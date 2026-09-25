import { Component } from '@angular/core';

interface PurposeCard {
  icon: string;
  title: string;
  description: string;
}

interface FeatureLink {
  icon: string;
  title: string;
  description: string;
  path: string;
  cta: string;
}

interface Creator {
  name: string;
  role: string;
  focus: string;
  initials: string;
  accent: 'primary' | 'secondary' | 'accent';
}

interface TechFact {
  label: string;
  value: string;
}

/**
 * Section 5.12 - About Us.
 * Static information only: the website's purpose, a features overview, the
 * creators and data-transparency details. No backend calls are made.
 */
@Component({
  selector: 'app-about-us',
  standalone: false,
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.scss',
})
export class AboutUsComponent {
  readonly tagline = 'NextGen BudgetBee · Educational Project';

  readonly purposeCards: PurposeCard[] = [
    {
      icon: '🎯',
      title: 'Our Purpose',
      description:
        'Give students a basic understanding of financial literacy - planning income, separating needs from wants, and making saving a habit. This website is a place to learn, not to judge anyone.',
    },
    {
      icon: '👥',
      title: 'Who It Is For',
      description:
        'School and university students, those living in hostels, those with part-time jobs, and anyone who wants to manage an allowance or scholarship better.',
    },
    {
      icon: '💡',
      title: 'Our Approach',
      description:
        'Every concept comes with a simple explanation, a visual infographic and a practical calculator. Less theory, more practice - so you can apply what you learn right away.',
    },
  ];

  readonly featureLinks: FeatureLink[] = [
    {
      icon: '📘',
      title: 'Budgeting Basics',
      description: 'What a budget is, how to build one and why it matters - step by step.',
      path: '/budgeting-basics',
      cta: 'Read basics',
    },
    {
      icon: '⚖️',
      title: 'Needs vs Wants',
      description: 'Use interactive practice to tell which spending is essential.',
      path: '/needs-vs-wants',
      cta: 'Practice now',
    },
    {
      icon: '🧮',
      title: '50-30-20 Rule',
      description: 'Split your income into 50% needs, 30% wants and 20% savings.',
      path: '/budget-rule',
      cta: 'Open calculator',
    },
    {
      icon: '🎯',
      title: 'Savings Goals',
      description: 'Calculate a goal target, deadline and monthly saving.',
      path: '/savings-goals',
      cta: 'Plan a goal',
    },
    {
      icon: '🧾',
      title: 'Expense Planner',
      description: 'Log monthly expenses by category and see the total and the remainder.',
      path: '/expense-planner',
      cta: 'Track expenses',
    },
    {
      icon: '🤖',
      title: 'AI Chatbot',
      description: 'A keyword-based assistant that answers budgeting questions instantly.',
      path: '/',
      cta: 'Ask a question',
    },
  ];

  readonly creators: Creator[] = [
    {
      name: 'Ayesha Khan',
      role: 'Content & Curriculum Lead',
      focus: 'Budgeting lessons, plain-language explanations and calculator edge cases.',
      initials: 'AK',
      accent: 'primary',
    },
    {
      name: 'Bilal Ahmed',
      role: 'Front-End Developer',
      focus: 'Angular architecture, routing, Reactive Forms and responsive layout.',
      initials: 'BA',
      accent: 'accent',
    },
    {
      name: 'Hina Siddiqui',
      role: 'UI / Visual Designer',
      focus: 'Design system, infographics, animations and accessibility review.',
      initials: 'HS',
      accent: 'secondary',
    },
    {
      name: 'Usman Tariq',
      role: 'QA & Student Testing',
      focus: 'Validation testing, dark mode checks and cross-device verification.',
      initials: 'UT',
      accent: 'primary',
    },
  ];

  readonly techFacts: TechFact[] = [
    { label: 'Front-end', value: 'Angular (Single Page Application) + SCSS' },
    { label: 'Styling', value: 'Tailwind CSS with project design tokens' },
    { label: 'Content source', value: 'Static JSON files in src/assets/data/' },
    { label: 'Backend', value: 'None - no server, no database' },
    { label: 'Data storage', value: 'Browser sessionStorage only (temporary)' },
    { label: 'Chatbot', value: 'Offline keyword matching - no external AI API' },
  ];

  readonly promises = [
    'No real banking, payment or account connection.',
    'User financial data is never sent to a server.',
    'Calculator results are clearly labelled as educational estimates.',
    'Session data is cleared as soon as you close the browser.',
  ];
}

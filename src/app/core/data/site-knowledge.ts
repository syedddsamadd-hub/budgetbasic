/**
 * Complete BudgetBasics website overview.
 *
 * This text is appended to the chatbot's system prompt (ChatbotApiService) so the
 * bot answers according to this website: what each page contains, which input each
 * calculator expects, where data is saved, and so on.
 *
 * To update the content, edit only this file - no other code change is needed.
 */
export const SITE_KNOWLEDGE = `
==================== BUDGETBASICS WEBSITE OVERVIEW ====================

WHAT IT IS
BudgetBasics ("NextGen BudgetBee") is a free educational Single Page Application (SPA) that
teaches students in Pakistan how to manage money. It has NO login, NO signup, NO fees and NO
banking. Its tagline is "Learn to Budget, Save Smart". Audience: school/university students,
hostel students, part-time workers and anyone on an allowance or scholarship.
This is a keyword "+ optional AI" assistant. It is NOT a financial advisor.

THE 9 HOME PAGE SECTIONS (route "/")
1. Hero - headline and two CTAs: "Try 50-30-20 Calculator" (/budget-rule) and "Learn Basics" (/budgeting-basics).
2. Quick Stats - live site visitor counter, current date & time, module count, educational-only badge.
3. Featured Tips - cards loaded from src/assets/data/tips.json.
4. Explore Modules Grid - links to every module page.
5. How It Works - 3 steps: pick a module, learn the concept, run the calculator.
6. Infographics Preview - preview of src/assets/data/infographics.json.
7. Money Mistakes Preview - preview of src/assets/data/mistakes.json.
8. Final CTA - buttons to the calculators and feedback form.
9. Footer - quick links, more pages, contact details, visitor counter and a live clock.

ALL ROUTES AND WHAT THEY DO
- /                     Home - the 9 sections above.
- /budgeting-basics     What a budget is, income vs expenses, sample student budget, budget cycle.
- /needs-vs-wants       Interactive practice. Look at an item, choose "Need" or "Want", and get
                        immediate correct/incorrect feedback plus an explanation.
                        Data: needs-wants-items.json (10 items).
- /budget-rule          50-30-20 Calculator (see below).
- /savings-goals        Savings Goal Calculator (see below).
- /expense-planner      Expense Planner (see below).
- /money-mistakes       5 common mistakes as expandable accordion cards (mistakes.json):
                        Impulse Buying, Ignoring Small Expenses, Unused Subscriptions,
                        Late Payments, Spending Without a Plan. Each card has a student scenario
                        plus a corrective action. Buttons: Expand all / Collapse all.
- /infographics         6 infographic visuals with caption + alt text (infographics.json):
                        Needs vs Wants, 50-30-20 Rule, Monthly Budget Cycle, Saving Challenges,
                        Decision Guide, Sample Student Budget (Rs 15,000 example).
- /search               Search page. Keyword input + topic filter chips (Saving, Needs, Expenses,
                        Goals, Budgeting, Infographics) + sort options: Newest, A-Z, Most Relevant.
                        It searches tips.json, mistakes.json and infographics.json together.
                        No results -> "No matching content found. Try a different keyword."
- /about-us             Website purpose, modules overview, the 4-person student team,
                        tech transparency table and the "safe & educational only" promises.
- /contact-us           Static contact info: email hello@budgetbasics.edu, demo phone
                        +92 300 000 0000, location Karachi Pakistan, demo social links.
                        There is NO contact form - use /feedback to send us feedback.
- /feedback             Feedback form (see below).
- /sitemap              Every page grouped into Learn / Calculators / Visual & Search / About & Support.
- **                    Page Not Found (404) with recovery links.

THE THREE CALCULATORS (Angular Reactive Forms, all client-side)
1) 50-30-20 Calculator - /budget-rule
   Input: monthly income (Rs). Required, must be a number greater than 0.
   Output: needs = income x 50%, wants = income x 30%, savings = income x 20%, each with an
   animated progress bar. Empty, negative, zero or non-numeric input shows an inline error and
   is NEVER calculated.
2) Savings Goal Calculator - /savings-goals
   Inputs: goal name, target amount, current savings, monthly contribution.
   Output: remaining amount = target - current, estimated months = ceil(remaining / monthly),
   progress percent = current / target x 100 (shown as a progress bar), plus goal-achieved state
   and an encouraging tip. Zero monthly contribution or zero target is blocked by validation.
3) Expense Planner - /expense-planner
   Input: multiple expense rows (date, category, description, amount). Add/remove rows.
   Categories come from expense-categories.json: Food, Transport, Education, Entertainment,
   Shopping, Utilities, Miscellaneous.
   Output: total expenses, monthly budget vs total, remaining amount, and per-category breakdown
   with progress bars. Rows persist in sessionStorage so a page refresh keeps them - they are
   gone when the browser tab closes.

SITE RULES THE ASSISTANT MUST KNOW
- Calculator results are EDUCATIONAL ESTIMATES, never real financial advice.
- There is no backend and no database. Nothing is uploaded. Only the chat message goes to the AI API.
- User-entered calculator data stays in component state or sessionStorage (temporary, tab-scoped).
- The feedback form keeps data ONLY in the browser, shows "Thank you for your feedback!" and
  then resets. It is never saved or transmitted.
- No banking, no payment, no investment, no real money moves through this website.
- Design: Tailwind CSS with the palette Forest Green #166534 (primary), Fresh Green #22c55e
  (primary-light), Warm Gold #f59e0b (secondary), Sky Blue #3b82f6 (accent),
  Emerald #10b981 (success), Coral Red #ef4444 (danger). Light page #f9fafb, dark page #0f172a.
- Features: sticky navbar with mobile hamburger drawer, dark-mode toggle, back-to-top button,
  visitor counter, real-time clock, scroll fade-in animations, accordion animations.

GLOBAL FEATURES
- Chatbot: this floating widget. It opens from the robot icon in the navbar or the Home page CTA,
  and is available on every page without a dedicated route.
- Dark mode toggle in the navbar; the choice is remembered in the browser.
- Search icon in the navbar links to /search.

SUGGESTED QUESTIONS THIS BOT HANDLES WELL
"What is the difference between a need and a want?", "How much should I save?",
"How do I apply the 50-30-20 rule?", "How do I stop overspending?",
"How do I use the Expense Planner?", "How do I set a savings goal?",
"What is on this website?".
=======================================================================
`;

/**
 * Answers used when the AI API is disabled, unreachable or returns nothing.
 * The plain-text fallback matches Section 5.10 of the requirements document.
 */
export const API_UNAVAILABLE_RESPONSE =
  'The AI assistant is unavailable right now. For the moment I can only share the information I already have - try a suggested question below or visit the "Budgeting Basics" page.';

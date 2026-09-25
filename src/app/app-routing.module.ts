import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AboutUsComponent } from './features/about-us/about-us.component';
import { BudgetRuleComponent } from './features/budget-rule/budget-rule.component';
import { BudgetingBasicsComponent } from './features/budgeting-basics/budgeting-basics.component';
import { ContactUsComponent } from './features/contact-us/contact-us.component';
import { ExpensePlannerComponent } from './features/expense-planner/expense-planner.component';
import { FeedbackComponent } from './features/feedback/feedback.component';
import { HomeComponent } from './features/home/home.component';
import { InfographicsGalleryComponent } from './features/infographics-gallery/infographics-gallery.component';
import { MoneyMistakesComponent } from './features/money-mistakes/money-mistakes.component';
import { NeedsVsWantsComponent } from './features/needs-vs-wants/needs-vs-wants.component';
import { PageNotFoundComponent } from './features/page-not-found/page-not-found.component';
import { SavingsGoalsComponent } from './features/savings-goals/savings-goals.component';
import { SearchResultsComponent } from './features/search-results/search-results.component';
import { SitemapComponent } from './features/sitemap/sitemap.component';

/**
 * Section 8 - complete route configuration.
 * The chatbot is NOT a route: it is a floating widget rendered by AppComponent
 * so that it stays available on every page.
 */
export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'BudgetBasics | Learn to Budget, Save Smart' },
  {
    path: 'budgeting-basics',
    component: BudgetingBasicsComponent,
    title: 'Budgeting Basics | BudgetBasics',
  },
  {
    path: 'needs-vs-wants',
    component: NeedsVsWantsComponent,
    title: 'Needs vs Wants | BudgetBasics',
  },
  { path: 'budget-rule', component: BudgetRuleComponent, title: '50-30-20 Rule | BudgetBasics' },
  { path: 'savings-goals', component: SavingsGoalsComponent, title: 'Savings Goals | BudgetBasics' },
  {
    path: 'expense-planner',
    component: ExpensePlannerComponent,
    title: 'Expense Planner | BudgetBasics',
  },
  {
    path: 'money-mistakes',
    component: MoneyMistakesComponent,
    title: 'Money Mistakes | BudgetBasics',
  },
  {
    path: 'infographics',
    component: InfographicsGalleryComponent,
    title: 'Infographics Gallery | BudgetBasics',
  },
  { path: 'search', component: SearchResultsComponent, title: 'Search | BudgetBasics' },
  { path: 'about-us', component: AboutUsComponent, title: 'About Us | BudgetBasics' },
  { path: 'contact-us', component: ContactUsComponent, title: 'Contact Us | BudgetBasics' },
  { path: 'feedback', component: FeedbackComponent, title: 'Feedback | BudgetBasics' },
  { path: 'sitemap', component: SitemapComponent, title: 'Sitemap | BudgetBasics' },
  { path: '**', component: PageNotFoundComponent, title: 'Page Not Found | BudgetBasics' },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      anchorScrolling: 'enabled',
      scrollPositionRestoration: 'enabled',
      scrollOffset: [0, 80],
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}

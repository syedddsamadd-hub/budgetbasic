import { provideHttpClient, withFetch } from '@angular/common/http';
import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AboutUsComponent } from './features/about-us/about-us.component';
import { BudgetRuleComponent } from './features/budget-rule/budget-rule.component';
import { BudgetingBasicsComponent } from './features/budgeting-basics/budgeting-basics.component';
import { ChatbotComponent } from './features/chatbot/chatbot.component';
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
import { BackToTopComponent } from './shared/components/back-to-top/back-to-top.component';
import { DarkModeToggleComponent } from './shared/components/dark-mode-toggle/dark-mode-toggle.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { RealTimeClockComponent } from './shared/components/real-time-clock/real-time-clock.component';
import { VisitorCounterComponent } from './shared/components/visitor-counter/visitor-counter.component';
import { ScrollRevealDirective } from './shared/directives/scroll-reveal.directive';

@NgModule({
  declarations: [
    AppComponent,
    // shared components + directives
    NavbarComponent,
    FooterComponent,
    BackToTopComponent,
    VisitorCounterComponent,
    RealTimeClockComponent,
    DarkModeToggleComponent,
    ScrollRevealDirective,
    // feature components
    HomeComponent,
    BudgetingBasicsComponent,
    NeedsVsWantsComponent,
    BudgetRuleComponent,
    SavingsGoalsComponent,
    ExpensePlannerComponent,
    MoneyMistakesComponent,
    InfographicsGalleryComponent,
    SearchResultsComponent,
    ChatbotComponent,
    AboutUsComponent,
    ContactUsComponent,
    FeedbackComponent,
    SitemapComponent,
    PageNotFoundComponent,
  ],
  imports: [BrowserModule, BrowserAnimationsModule, FormsModule, ReactiveFormsModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners(), provideHttpClient(withFetch())],
  bootstrap: [AppComponent],
})
export class AppModule {}

import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { FormControl } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';

import { SearchFilterService, SortMode } from '../../core/services/search-filter.service';

interface SortOption {
  value: SortMode;
  label: string;
}

/**
 * Section 5.11 - search, sort and filter across tips, mistakes and infographics.
 * All filtering happens in the browser against the bundled JSON content.
 */
@Component({
  selector: 'app-search-results',
  standalone: false,
  templateUrl: './search-results.component.html',
  styleUrl: './search-results.component.scss',
})
export class SearchResultsComponent implements OnInit, OnDestroy {
  private readonly searchFilterService = inject(SearchFilterService);
  private readonly route = inject(ActivatedRoute);
  private readonly destroy$ = new Subject<void>();

  readonly sortOptions: SortOption[] = [
    { value: 'newest', label: 'Newest' },
    { value: 'az', label: 'A-Z' },
    { value: 'relevance', label: 'Most Relevant' },
  ];

  readonly searchControl = new FormControl('', { nonNullable: true });

  readonly results$ = this.searchFilterService.results$;
  readonly topics$ = this.searchFilterService.topics$;
  readonly selectedTopic$ = this.searchFilterService.topic$;
  readonly selectedSort$ = this.searchFilterService.sort$;

  ngOnInit(): void {
    // Supports /search?q=need links (e.g. from the navbar search shortcut).
    const initialTerm = this.route.snapshot.queryParamMap.get('q');
    if (initialTerm) {
      this.searchControl.setValue(initialTerm);
    }
    this.searchFilterService.search(initialTerm ?? '');

    this.searchControl.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe((term) => this.searchFilterService.search(term));
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /** Enter key in the search box re-applies the keyword. */
  submitSearch(): void {
    this.searchFilterService.search(this.searchControl.value);
  }

  onSortChange(value: string): void {
    if (value === 'newest' || value === 'az' || value === 'relevance') {
      this.searchFilterService.sortBy(value);
    }
  }

  selectTopic(topic: string): void {
    this.searchFilterService.filterByTopic(topic);
  }

  clearSearch(): void {
    this.searchControl.setValue('');
    this.searchFilterService.reset();
  }

  sourceLabel(source: string): string {
    switch (source) {
      case 'Mistake':
        return 'Money Mistake';
      case 'Infographic':
        return 'Infographic';
      default:
        return 'Tip';
    }
  }
}

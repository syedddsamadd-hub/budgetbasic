import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, combineLatest, map, shareReplay } from 'rxjs';

import { DataService } from './data.service';

export type SortMode = 'newest' | 'az' | 'relevance';

export type SearchSource = 'Tip' | 'Mistake' | 'Infographic';

/** One unified, searchable content record (Section 5.11). */
export interface SearchItem {
  id: number;
  title: string;
  description: string;
  category: string;
  source: SearchSource;
  /** How many times the search term appears - used by "Most Relevant". */
  relevance: number;
}

export const ALL_TOPICS = 'All';

/**
 * Combines tips.json + mistakes.json + infographics.json into one searchable
 * list and exposes search() / sortBy() / filterByTopic() (Section 5.11).
 *
 * search()      -> sets the typed keyword
 * sortBy()      -> 'newest' | 'az' | 'relevance'
 * filterByTopic -> a topic chip value (or ALL_TOPICS)
 * results$      -> the filtered, sorted list the UI renders
 */
@Injectable({
  providedIn: 'root',
})
export class SearchFilterService {
  private readonly dataService = inject(DataService);

  private readonly termSubject = new BehaviorSubject<string>('');
  private readonly sortSubject = new BehaviorSubject<SortMode>('newest');
  private readonly topicSubject = new BehaviorSubject<string>(ALL_TOPICS);

  readonly term$: Observable<string> = this.termSubject.asObservable();
  readonly sort$: Observable<SortMode> = this.sortSubject.asObservable();
  readonly topic$: Observable<string> = this.topicSubject.asObservable();

  /** All content records, built once from the three JSON sources. */
  private readonly items$: Observable<SearchItem[]> = combineLatest([
    this.dataService.getTips(),
    this.dataService.getMistakes(),
    this.dataService.getInfographics(),
  ]).pipe(
    map(([tips, mistakes, infographics]) => [
      ...tips.map<SearchItem>((tip) => ({
        id: tip.id,
        title: tip.title,
        description: tip.description,
        category: tip.category,
        source: 'Tip',
        relevance: 0,
      })),
      ...mistakes.map<SearchItem>((mistake) => ({
        id: mistake.id,
        title: mistake.title,
        description: `${mistake.scenario} ${mistake.correctiveAction}`,
        category: 'Money Mistakes',
        source: 'Mistake',
        relevance: 0,
      })),
      ...infographics.map<SearchItem>((info) => ({
        id: info.id,
        title: info.topic,
        description: `${info.caption} ${info.altText}`,
        category: 'Infographics',
        source: 'Infographic',
        relevance: 0,
      })),
    ]),
    shareReplay(1),
  );

  /** Topic chips: "All" plus every distinct category found in the content. */
  readonly topics$: Observable<string[]> = this.items$.pipe(
    map((items) => [ALL_TOPICS, ...Array.from(new Set(items.map((item) => item.category)))]),
  );

  /** Live result list for the Search page. */
  readonly results$: Observable<SearchItem[]> = combineLatest([
    this.items$,
    this.termSubject,
    this.sortSubject,
    this.topicSubject,
  ]).pipe(map(([items, term, sort, topic]) => this.query(items, term, sort, topic)));

  search(term: string): void {
    this.termSubject.next((term ?? '').trim());
  }

  sortBy(mode: SortMode): void {
    this.sortSubject.next(mode);
  }

  filterByTopic(topic: string): void {
    this.topicSubject.next(topic && topic.length > 0 ? topic : ALL_TOPICS);
  }

  /** Clears keyword + topic and restores the default sort. */
  reset(): void {
    this.termSubject.next('');
    this.topicSubject.next(ALL_TOPICS);
    this.sortSubject.next('newest');
  }

  private query(items: SearchItem[], term: string, sort: SortMode, topic: string): SearchItem[] {
    const needle = term.toLowerCase();

    const filtered = items
      .filter((item) => topic === ALL_TOPICS || item.category === topic)
      .filter((item) => {
        if (!needle) {
          return true;
        }
        const haystack = `${item.title} ${item.description} ${item.category}`.toLowerCase();
        return haystack.includes(needle);
      })
      .map((item) => ({
        ...item,
        relevance: needle ? this.countMatches(`${item.title} ${item.description}`, needle) : 0,
      }));

    return this.sortItems(filtered, sort);
  }

  private countMatches(text: string, needle: string): number {
    if (!needle) {
      return 0;
    }
    const haystack = text.toLowerCase();
    let count = 0;
    let index = haystack.indexOf(needle);
    while (index !== -1) {
      count += 1;
      index = haystack.indexOf(needle, index + needle.length);
    }
    return count;
  }

  private sortItems(items: SearchItem[], sort: SortMode): SearchItem[] {
    const copy = [...items];

    switch (sort) {
      case 'az':
        return copy.sort((a, b) => a.title.localeCompare(b.title));
      case 'relevance':
        return copy.sort((a, b) => b.relevance - a.relevance || a.title.localeCompare(b.title));
      case 'newest':
      default:
        return copy.sort((a, b) => b.id - a.id);
    }
  }
}

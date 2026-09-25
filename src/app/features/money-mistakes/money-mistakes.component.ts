import { Component, OnInit, inject } from '@angular/core';

import { DataService } from '../../core/services/data.service';
import { Mistake } from '../../core/models/mistake.model';
import { expandCollapse } from '../../shared/animations/accordion.animation';

/**
 * Section 5.8 - common money mistakes as expandable accordion cards.
 * toggleCard() flips the flag for one card; aria-expanded keeps it accessible.
 */
@Component({
  selector: 'app-money-mistakes',
  standalone: false,
  templateUrl: './money-mistakes.component.html',
  styleUrl: './money-mistakes.component.scss',
  animations: [expandCollapse],
})
export class MoneyMistakesComponent implements OnInit {
  private readonly dataService = inject(DataService);

  mistakes: Mistake[] = [];

  /** Ids of the cards that are currently expanded. */
  private readonly openIds = new Set<number>();

  ngOnInit(): void {
    this.dataService.getMistakes().subscribe((mistakes) => {
      this.mistakes = Array.isArray(mistakes) ? mistakes : [];
    });
  }

  toggleCard(id: number): void {
    if (this.openIds.has(id)) {
      this.openIds.delete(id);
    } else {
      this.openIds.add(id);
    }
  }

  isExpanded(id: number): boolean {
    return this.openIds.has(id);
  }

  expandAll(): void {
    this.mistakes.forEach((mistake) => this.openIds.add(mistake.id));
  }

  collapseAll(): void {
    this.openIds.clear();
  }
}

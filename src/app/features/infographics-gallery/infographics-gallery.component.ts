import { Component, OnInit, inject } from '@angular/core';

import { DataService } from '../../core/services/data.service';
import { Infographic } from '../../core/models/infographic.model';

export const ALL_TOPICS = 'All';

/**
 * Section 5.9 - learning gallery with topic filter chips.
 * Every image has meaningful alt text coming from infographics.json.
 */
@Component({
  selector: 'app-infographics-gallery',
  standalone: false,
  templateUrl: './infographics-gallery.component.html',
  styleUrl: './infographics-gallery.component.scss',
})
export class InfographicsGalleryComponent implements OnInit {
  private readonly dataService = inject(DataService);

  allImages: Infographic[] = [];
  topics: string[] = [ALL_TOPICS];
  selectedTopic = ALL_TOPICS;

  ngOnInit(): void {
    this.dataService.getInfographics().subscribe((images) => {
      this.allImages = Array.isArray(images) ? images : [];
      this.topics = [ALL_TOPICS, ...Array.from(new Set(this.allImages.map((image) => image.topic)))];
    });
  }

  /** Section 5.9 - filteredImages computed from selectedTopic. */
  get filteredImages(): Infographic[] {
    if (this.selectedTopic === ALL_TOPICS) {
      return this.allImages;
    }
    return this.allImages.filter((image) => image.topic === this.selectedTopic);
  }

  selectTopic(topic: string): void {
    this.selectedTopic = topic;
  }
}

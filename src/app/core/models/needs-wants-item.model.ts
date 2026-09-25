/** A spending item can only be classified as a need or a want. */
export type NeedOrWant = 'need' | 'want';

/**
 * An item the student has to classify as "Need" or "Want".
 * Source: src/assets/data/needs-wants-items.json
 */
export interface NeedsWantsItem {
  id: number;
  itemName: string;
  icon: string;
  correctAnswer: NeedOrWant;
  explanation: string;
}

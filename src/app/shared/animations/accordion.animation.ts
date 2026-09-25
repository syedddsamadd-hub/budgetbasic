import { animate, state, style, transition, trigger } from '@angular/animations';

/**
 * Section 10.5 - accordion expand/collapse height animation.
 * Usage: [@expandCollapse]="isOpen ? 'expanded' : 'collapsed'"
 */
export const expandCollapse = trigger('expandCollapse', [
  state(
    'collapsed',
    style({
      height: '0px',
      opacity: '0',
      overflow: 'hidden',
    }),
  ),
  state(
    'expanded',
    style({
      height: '*',
      opacity: '1',
      overflow: 'hidden',
    }),
  ),
  transition('collapsed <=> expanded', animate('300ms ease')),
]);

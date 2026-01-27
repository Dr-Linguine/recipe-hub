import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-arrow-right-icon',
  standalone: true,
  template: `
    <svg [class]="iconClass" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
    </svg>
  `
})
export class ArrowRightIconComponent {
  @Input() iconClass = 'w-6 h-6';
}

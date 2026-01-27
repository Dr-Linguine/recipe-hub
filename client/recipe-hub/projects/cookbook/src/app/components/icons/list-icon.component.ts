import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-list-icon',
  standalone: true,
  template: `
    <svg [class]="iconClass" fill="currentColor" viewBox="0 0 24 24">
      <path d="M3 13h8v-2H3v2zm0 4h8v-2H3v2zm0-8h8V7H3v2zm10 0h8V7h-8v2zm0 4h8v-2h-8v2zm0 4h8v-2h-8v2z" />
    </svg>
  `
})
export class ListIconComponent {
  @Input() iconClass = 'w-5 h-5';
}

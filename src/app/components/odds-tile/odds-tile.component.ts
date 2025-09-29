import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-odds-tile',
  standalone: true,
  imports: [CommonModule],
  template: `
  <div class="odds-tile" [class.selected]="selected" (click)="onClick()">
    <div class="odds-label">{{ label }}</div>
    <div class="odds-value">{{ price | number: '1.2-2' }}</div>
  </div>
  `,
  styles: [``]
})
export class OddsTileComponent {
  @Input() price = 1.5;
  @Input() label = '1';
  @Input() selected = false;
  @Output() select = new EventEmitter<void>();

  onClick() {
    this.select.emit();
  }
}

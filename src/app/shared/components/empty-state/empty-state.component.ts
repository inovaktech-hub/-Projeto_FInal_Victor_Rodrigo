import { Component, Input } from '@angular/core';

/** Estado vazio ilustrado — usado em conversas e no fim do deck. */
@Component({
  selector: 'app-empty-state',
  standalone: true,
  templateUrl: './empty-state.component.html',
  styleUrl: './empty-state.component.scss'
})
export class EmptyStateComponent {
  @Input({ required: true }) art = '';
  @Input({ required: true }) title = '';
  @Input() description = '';
}

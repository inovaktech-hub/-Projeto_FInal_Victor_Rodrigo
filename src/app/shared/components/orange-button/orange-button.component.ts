import { Component, EventEmitter, Input, Output } from '@angular/core';

type ButtonSize = 'sm' | 'md' | 'lg';

/** Botão principal da marca com gradiente laranja→coral. */
@Component({
  selector: 'app-orange-button',
  standalone: true,
  templateUrl: './orange-button.component.html',
  styleUrl: './orange-button.component.scss'
})
export class OrangeButtonComponent {
  @Input() size: ButtonSize = 'md';
  @Output() pressed = new EventEmitter<void>();
}

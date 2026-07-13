import { Component, EventEmitter, Input, Output } from '@angular/core';
import { LucideAngularModule, Check } from 'lucide-angular';

/** Checkbox customizado no estilo visual do Juntô. */
@Component({
  selector: 'app-juntoo-checkbox',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './juntoo-checkbox.component.html',
  styleUrl: './juntoo-checkbox.component.scss'
})
export class JuntooCheckboxComponent {
  @Input() checked = false;
  @Output() checkedChange = new EventEmitter<boolean>();

  readonly checkIcon = Check;

  toggle(): void {
    this.checkedChange.emit(!this.checked);
  }
}

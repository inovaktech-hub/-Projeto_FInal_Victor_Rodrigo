import { Component, Input } from '@angular/core';

type LogoSize = 'icon' | 'sm' | 'md';

/** Logotipo oficial do Juntô — prato, coração e talheres. */
@Component({
  selector: 'app-brand-logo',
  standalone: true,
  templateUrl: './brand-logo.component.html',
  styleUrl: './brand-logo.component.scss'
})
export class BrandLogoComponent {
  @Input() size: LogoSize = 'md';

  get markOnly(): boolean {
    return this.size === 'icon';
  }
}

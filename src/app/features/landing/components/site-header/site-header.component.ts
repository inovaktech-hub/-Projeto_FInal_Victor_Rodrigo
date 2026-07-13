import { Component, EventEmitter, Output } from '@angular/core';
import { BrandLogoComponent } from '../../../../shared/components/brand-logo/brand-logo.component';
import { OrangeButtonComponent } from '../../../../shared/components/orange-button/orange-button.component';

/** Cabeçalho fixo da landing page: navegação + Entrar + Cadastrar-se. */
@Component({
  selector: 'app-site-header',
  standalone: true,
  imports: [BrandLogoComponent, OrangeButtonComponent],
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.scss'
})
export class SiteHeaderComponent {
  @Output() loginRequested = new EventEmitter<void>();
  @Output() signUpRequested = new EventEmitter<void>();

  readonly navLinks = [
    { label: 'Pratos', href: '#pratos' },
    { label: 'Como Funciona', href: '#como-funciona' },
    { label: 'Missão', href: '#missao' },
    { label: 'Sobre', href: '#sobre' }
  ];
}

import { Component } from '@angular/core';
import { LucideAngularModule, Instagram, Twitter, Linkedin, Apple, Play } from 'lucide-angular';
import { BrandLogoComponent } from '../../../../shared/components/brand-logo/brand-logo.component';

/** Rodapé institucional da landing page. */
@Component({
  selector: 'app-site-footer',
  standalone: true,
  imports: [LucideAngularModule, BrandLogoComponent],
  templateUrl: './site-footer.component.html',
  styleUrl: './site-footer.component.scss'
})
export class SiteFooterComponent {
  readonly socialIcons = [Instagram, Twitter, Linkedin];

  readonly linkColumns = [
    { title: 'App', links: ['Descobrir Pratos', 'Matches', 'Date às Cegas', 'Eventos Gastronômicos'] },
    { title: 'Empresa', links: ['Sobre Nós', 'Parceiros', 'Imprensa', 'Carreiras'] },
    { title: 'Legal', links: ['Termos de Uso', 'Privacidade', 'LGPD', 'Suporte'] }
  ];

  readonly storeButtons = [
    { icon: Apple, store: 'App Store', sub: 'Download on the' },
    { icon: Play, store: 'Google Play', sub: 'Get it on' }
  ];
}

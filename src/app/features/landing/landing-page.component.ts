/*
K-TECH STARTUP - PROPRIETARY AND CONFIDENTIAL
PROJETO: JUNTÔ
Copyright (c) 2026 Victor Rodrigo dos Santos Ribeiro / K-Tech.
Todos os direitos reservados.

AVISO LEGAL PARA AVALIAÇÃO ACADÊMICA (SENAI):
Este código-fonte referente ao projeto "Juntô" é disponibilizado estritamente para fins de 
avaliação técnica e acadêmica pelo corpo docente/avaliadores do SENAI.

É expressamente proibida a cópia, clonagem, extração de código, modificação, distribuição, 
uso comercial ou reprodução total ou parcial desta interface, lógica ou arquitetura sem a 
autorização prévia e por escrito do inventor (Victor Rodrigo dos Santos Ribeiro) e da K-Tech.
*/

import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { SiteHeaderComponent } from './components/site-header/site-header.component';
import { HeroSectionComponent } from './components/hero-section/hero-section.component';
import { DishCarouselComponent } from './components/dish-carousel/dish-carousel.component';
import { HowItWorksSectionComponent } from './components/how-it-works-section/how-it-works-section.component';
import { MissionSectionComponent } from './components/mission-section/mission-section.component';
import { ReviewsSectionComponent } from './components/reviews-section/reviews-section.component';
import { CtaBannerComponent } from './components/cta-banner/cta-banner.component';
import { SiteFooterComponent } from './components/site-footer/site-footer.component';
import { AuthModalComponent, AuthMode } from '../auth/auth-modal/auth-modal.component';

/**
 * Página pública do Juntô.
 * Orquestra as seções e o modal de acesso (login/cadastro).
 */
@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [
    SiteHeaderComponent,
    HeroSectionComponent,
    DishCarouselComponent,
    HowItWorksSectionComponent,
    MissionSectionComponent,
    ReviewsSectionComponent,
    CtaBannerComponent,
    SiteFooterComponent,
    AuthModalComponent
  ],
  templateUrl: './landing-page.component.html'
})
export class LandingPageComponent {
  readonly authOpen = signal(false);
  readonly initialMode = signal<AuthMode>('login');

  constructor(private readonly router: Router) {}

  /** Abre o modal já na aba pedida (Entrar ou Cadastrar-se). */
  openAuth(mode: AuthMode): void {
    this.initialMode.set(mode);
    this.authOpen.set(true);
  }

  closeAuth(): void {
    this.authOpen.set(false);
  }

  /** O AuthService já criou a sessão; aqui só navegamos. */
  onAuthenticated(): void {
    this.authOpen.set(false);
    this.router.navigate(['/app/descobrir']);
  }
}

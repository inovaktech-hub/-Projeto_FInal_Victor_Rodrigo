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

import { Component } from '@angular/core';
import { AuthService } from '../../../../core/services/auth.service';
import { NotificationsBellComponent } from '../../components/notifications-bell/notifications-bell.component';
import { SwipeDeckComponent } from '../../components/swipe-deck/swipe-deck.component';
import { RightPanelComponent } from '../../components/right-panel/right-panel.component';

/**
 * Tela "Descobrir": deck de swipe de pratos ao centro,
 * agenda e Chef AI no painel lateral (monitores largos).
 */
@Component({
  selector: 'app-discover-page',
  standalone: true,
  imports: [NotificationsBellComponent, SwipeDeckComponent, RightPanelComponent],
  templateUrl: './discover-page.component.html',
  styleUrl: './discover-page.component.scss'
})
export class DiscoverPageComponent {
  readonly user = this.auth.currentUser;

  constructor(private readonly auth: AuthService) {}

  get firstName(): string {
    return this.user()?.name.split(' ')[0] ?? '';
  }
}

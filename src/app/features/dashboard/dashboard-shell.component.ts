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
import { Router, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { SidebarNavComponent } from './components/sidebar-nav/sidebar-nav.component';
import { ChefAiPanelComponent } from './components/chef-ai-panel/chef-ai-panel.component';

/**
 * Casca da área logada: navegação fixa + <router-outlet> para as páginas
 * (Descobrir, Matches, Config, Perfil do Restaurante).
 */
@Component({
  selector: 'app-dashboard-shell',
  standalone: true,
  imports: [RouterOutlet, SidebarNavComponent, ChefAiPanelComponent],
  templateUrl: './dashboard-shell.component.html',
  styleUrl: './dashboard-shell.component.scss'
})
export class DashboardShellComponent {
  readonly showChefAi = signal(false);
  readonly user = this.auth.currentUser;

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router
  ) {}

  toggleChefAi(): void {
    this.showChefAi.update((v) => !v);
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}

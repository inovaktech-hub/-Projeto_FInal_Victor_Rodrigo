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
import { LucideAngularModule, Moon, Sun, LogOut, ShieldCheck } from 'lucide-angular';
import { Router } from '@angular/router';
import { ThemeService, ThemeMode } from '../../../../core/services/theme.service';
import { AuthService } from '../../../../core/services/auth.service';

/** Configurações: aparência (tema claro/escuro), conta e privacidade. */
@Component({
  selector: 'app-settings-page',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './settings-page.component.html',
  styleUrl: './settings-page.component.scss'
})
export class SettingsPageComponent {
  readonly icons = { Moon, Sun, LogOut, ShieldCheck };

  readonly theme = this.themeService.current;
  readonly user = this.auth.currentUser;

  constructor(
    private readonly themeService: ThemeService,
    private readonly auth: AuthService,
    private readonly router: Router
  ) {}

  setTheme(mode: ThemeMode): void {
    this.themeService.set(mode);
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}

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
import { RouterLink } from '@angular/router';
import { LucideAngularModule, Bookmark, MapPin, Star, Trash2, ChevronRight } from 'lucide-angular';
import { FavoritesService } from '../../../../core/services/favorites.service';
import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state.component';

/**
 * Aba "Salvos": pratos e restaurantes guardados pelo bookmark do swipe.
 * Cada item abre o perfil do restaurante para pedir ou marcar date.
 */
@Component({
  selector: 'app-saved-page',
  standalone: true,
  imports: [RouterLink, LucideAngularModule, EmptyStateComponent],
  templateUrl: './saved-page.component.html',
  styleUrl: './saved-page.component.scss'
})
export class SavedPageComponent {
  readonly icons = { Bookmark, MapPin, Star, Trash2, ChevronRight };
  readonly saved = this.favorites.saved;

  constructor(private readonly favorites: FavoritesService) {}

  remove(cardId: number): void {
    this.favorites.remove(cardId);
  }
}

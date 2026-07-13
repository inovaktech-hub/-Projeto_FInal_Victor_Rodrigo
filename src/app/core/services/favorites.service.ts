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

import { Injectable, computed, signal } from '@angular/core';
import { SwipeCard } from '../models';

/** Prato salvo pelo usuário (botão de bookmark no swipe). */
export interface SavedDish {
  card: SwipeCard;
  savedAt: string;
}

/**
 * Pratos e restaurantes salvos.
 * O bookmark do deck grava aqui; a aba "Salvos" lê daqui.
 */
@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private readonly items = signal<SavedDish[]>([]);
  readonly saved = this.items.asReadonly();
  readonly count = computed(() => this.items().length);

  isSaved(cardId: number): boolean {
    return this.items().some((item) => item.card.id === cardId);
  }

  /** Alterna salvo/removido; retorna true se acabou de salvar. */
  toggle(card: SwipeCard): boolean {
    if (this.isSaved(card.id)) {
      this.remove(card.id);
      return false;
    }
    this.items.update((list) => [
      { card, savedAt: new Date().toLocaleDateString('pt-BR') },
      ...list
    ]);
    return true;
  }

  remove(cardId: number): void {
    this.items.update((list) => list.filter((item) => item.card.id !== cardId));
  }
}

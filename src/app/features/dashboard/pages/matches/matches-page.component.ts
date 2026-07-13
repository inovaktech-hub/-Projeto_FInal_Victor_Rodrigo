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

import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  LucideAngularModule, Send, MapPin, Clock, Utensils, ArrowLeft, Trash2
} from 'lucide-angular';
import { DatesService } from '../../../../core/services/dates.service';
import { CatalogService } from '../../../../core/services/catalog.service';
import { AuthService } from '../../../../core/services/auth.service';
import { MatchCandidate, SwipeCard } from '../../../../core/models';
import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state.component';

/**
 * Aba Matches: lista de conversas com as pessoas com quem você marcou um date.
 * Regra: a conversa só existe depois do encontro agendado — por isso a lista
 * começa vazia em contas novas.
 */
@Component({
  selector: 'app-matches-page',
  standalone: true,
  imports: [FormsModule, RouterLink, LucideAngularModule, EmptyStateComponent],
  templateUrl: './matches-page.component.html',
  styleUrl: './matches-page.component.scss'
})
export class MatchesPageComponent {
  readonly icons = { Send, MapPin, Clock, Utensils, ArrowLeft, Trash2 };

  readonly threads = this.dates.threads;

  /** Pessoas com quem você deu match — a faixa de fotos do topo. */
  readonly matches: MatchCandidate[] = this.dates.candidates;
  readonly selectedId = signal<string | null>(null);
  readonly draft = signal('');

  /** Conversa aberta; no desktop abre a primeira automaticamente. */
  readonly selected = computed(() => {
    const list = this.threads();
    const id = this.selectedId() ?? list[0]?.id;
    return list.find((thread) => thread.id === id) ?? null;
  });

  /** Match selecionado na faixa de fotos — abre o card "por que deu match". */
  readonly selectedMatch = signal<MatchCandidate | null>(null);

  readonly user = this.auth.currentUser;

  constructor(
    private readonly dates: DatesService,
    private readonly catalog: CatalogService,
    private readonly auth: AuthService
  ) {}

  /** O prato em comum: você e a pessoa curtiram o mesmo no swipe. */
  sharedDishOf(person: MatchCandidate): SwipeCard | undefined {
    return this.catalog.swipeCards.find((card) =>
      card.dish.toLowerCase().includes(person.favoriteDish.toLowerCase())
    );
  }

  closeMatchCard(): void {
    this.selectedMatch.set(null);
  }

  /** Do card do match direto para a conversa (se o date já existe). */
  openThreadOf(person: MatchCandidate): void {
    const thread = this.threads().find((t) => t.personName === person.name);
    if (thread) {
      this.selectedId.set(thread.id);
    }
    this.selectedMatch.set(null);
  }

  open(id: string): void {
    this.selectedId.set(id);
  }

  /** Tocar na foto abre o card explicando o motivo do match. */
  openByPerson(person: MatchCandidate): void {
    this.selectedMatch.set(person);
  }

  hasThread(person: MatchCandidate): boolean {
    return this.threads().some((t) => t.personName === person.name);
  }

  back(): void {
    this.selectedId.set(null);
  }

  send(): void {
    const text = this.draft().trim();
    const thread = this.selected();
    if (!text || !thread) {
      return;
    }
    this.dates.sendMessage(thread.id, text);
    this.draft.set('');
  }

  cancelDate(threadId: string): void {
    this.dates.cancelDate(threadId);
    this.selectedId.set(null);
  }

  /** Prévia da última mensagem, exibida na lista. */
  lastMessageOf(threadId: string): string {
    const thread = this.threads().find((t) => t.id === threadId);
    const last = thread?.messages[thread.messages.length - 1];
    return last ? last.text : '';
  }
}

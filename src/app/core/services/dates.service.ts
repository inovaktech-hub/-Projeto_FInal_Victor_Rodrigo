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
import { ChatMessage, ChatThread, MatchCandidate, UpcomingDate } from '../models';

interface BookingRequest {
  candidate: MatchCandidate;
  restaurantId: string;
  restaurantName: string;
  dish: string;
  when: string;
  dateType: 'Date às Cegas' | 'Encontro';
}

/**
 * Encontros agendados e suas conversas.
 * A aba Matches abre com os dates já marcados pelo usuário; cada novo
 * agendamento no perfil de um restaurante cria mais uma conversa aqui.
 */
@Injectable({ providedIn: 'root' })
export class DatesService {
  /** Pessoas compatíveis disponíveis para convidar. */
  readonly candidates: MatchCandidate[] = [
    {
      id: 'mariana',
      name: 'Mariana L.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&auto=format',
      favoriteDish: 'Risoto de Funghi',
      affinity: 97
    },
    {
      id: 'carla',
      name: 'Carla R.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&auto=format',
      favoriteDish: 'Sashimi Omakase',
      affinity: 91
    },
    {
      id: 'beatriz',
      name: 'Beatriz S.',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop&auto=format',
      favoriteDish: 'Moqueca',
      affinity: 88
    },
    {
      id: 'rafael',
      name: 'Rafael S.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&auto=format',
      favoriteDish: 'Cacio e Pepe',
      affinity: 84
    }
  ];

  /** Conversas dos dates já marcados. */
  private readonly chats = signal<ChatThread[]>(this.initialThreads());
  readonly threads = this.chats.asReadonly();

  /** Painel lateral do Descobrir reflete a mesma agenda. */
  readonly upcomingDates = computed<UpcomingDate[]>(() =>
    this.chats().map((thread) => ({
      avatar: thread.personAvatar,
      name: thread.personName,
      dish: thread.dish,
      restaurant: thread.restaurantName,
      date: thread.when,
      type: thread.dateType,
      online: true
    }))
  );

  /** Marca o encontro e abre a conversa com a primeira mensagem da pessoa. */
  bookDate(request: BookingRequest): ChatThread {
    const thread: ChatThread = {
      id: `${request.candidate.id}-${Date.now()}`,
      personName: request.candidate.name,
      personAvatar: request.candidate.avatar,
      restaurantId: request.restaurantId,
      restaurantName: request.restaurantName,
      dish: request.dish,
      when: request.when,
      dateType: request.dateType,
      messages: [
        {
          id: 'welcome-' + Date.now(),
          author: 'them',
          text: `Combinado! ${request.restaurantName}, ${request.when.toLowerCase()}. Já quero provar o ${request.dish.toLowerCase()} 😄`,
          time: this.now()
        }
      ]
    };

    this.chats.update((list) => [thread, ...list]);
    return thread;
  }

  sendMessage(threadId: string, text: string): void {
    const message: ChatMessage = {
      id: `${threadId}-${Date.now()}`,
      author: 'me',
      text,
      time: this.now()
    };

    this.chats.update((list) =>
      list.map((thread) =>
        thread.id === threadId ? { ...thread, messages: [...thread.messages, message] } : thread
      )
    );
  }

  cancelDate(threadId: string): void {
    this.chats.update((list) => list.filter((thread) => thread.id !== threadId));
  }

  private now(): string {
    return new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }

  /** Dates que o usuário já tinha marcado — a aba Matches nunca abre vazia. */
  private initialThreads(): ChatThread[] {
    return [
      {
        id: 'mariana-osteria',
        personName: 'Mariana L.',
        personAvatar: this.avatarOf('mariana'),
        restaurantId: 'osteria-dei-mori',
        restaurantName: 'Osteria dei Mori',
        dish: 'Risoto de Funghi Porcini',
        when: 'Hoje, 20h',
        dateType: 'Date às Cegas',
        messages: [
          { id: 'm1', author: 'them', text: 'Oi! Vi que a gente deu match no risoto de funghi 😍', time: '18:02' },
          { id: 'm2', author: 'me', text: 'Sim! É meu prato favorito da Osteria. Topa hoje às 20h?', time: '18:05' },
          { id: 'm3', author: 'them', text: 'Fechado! Te encontro lá. Vou de casaco vinho pra você me achar 😄', time: '18:07' }
        ]
      },
      {
        id: 'carla-kuro',
        personName: 'Carla R.',
        personAvatar: this.avatarOf('carla'),
        restaurantId: 'kuro-sushi',
        restaurantName: 'Kuro Sushi',
        dish: 'Sashimi Omakase',
        when: 'Sexta, 21h',
        dateType: 'Encontro',
        messages: [
          { id: 'c1', author: 'them', text: 'Nunca fui num omakase, é minha primeira vez! Alguma dica?', time: '12:40' },
          { id: 'c2', author: 'me', text: 'Vai com fome e sem pressa, o itamae explica peça por peça. Você vai amar!', time: '12:52' }
        ]
      }
    ];
  }

  private avatarOf(id: string): string {
    return this.candidates.find((c) => c.id === id)?.avatar ?? '';
  }
}

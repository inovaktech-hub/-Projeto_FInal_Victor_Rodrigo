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

export interface AppNotification {
  id: string;
  emoji: string;
  title: string;
  detail: string;
  time: string;
  read: boolean;
}

/**
 * Central de notificações do app.
 * Ações do usuário (salvar prato, marcar date, fazer pedido)
 * geram avisos aqui; o sino do topo exibe e marca como lidos.
 */
@Injectable({ providedIn: 'root' })
export class NotificationsService {
  private readonly items = signal<AppNotification[]>([
    {
      id: 'welcome',
      emoji: '🎉',
      title: 'Bem-vindo ao Juntô!',
      detail: 'Deslize nos pratos que te dão fome — o resto a gente combina.',
      time: 'agora',
      read: false
    }
  ]);

  readonly notifications = this.items.asReadonly();
  readonly unreadCount = computed(() => this.items().filter((n) => !n.read).length);

  push(emoji: string, title: string, detail: string): void {
    this.items.update((list) => [
      {
        id: `notif-${Date.now()}`,
        emoji,
        title,
        detail,
        time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        read: false
      },
      ...list
    ]);
  }

  markAllRead(): void {
    this.items.update((list) => list.map((n) => ({ ...n, read: true })));
  }
}

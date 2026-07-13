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

import { Injectable, signal } from '@angular/core';

/** Pedido feito pelo app no perfil do restaurante. */
export interface Order {
  id: string;
  restaurantId: string;
  restaurantName: string;
  dish: string;
  price: string;
  quantity: number;
  status: 'confirmado';
  placedAt: string;
}

/**
 * Pedidos do usuário. Hoje confirma na hora (protótipo);
 * no futuro conversa com o PDV do restaurante parceiro.
 */
@Injectable({ providedIn: 'root' })
export class OrdersService {
  private readonly list = signal<Order[]>([]);
  readonly orders = this.list.asReadonly();

  place(order: Omit<Order, 'id' | 'status' | 'placedAt'>): Order {
    const placed: Order = {
      ...order,
      id: `order-${Date.now()}`,
      status: 'confirmado',
      placedAt: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    };
    this.list.update((orders) => [placed, ...orders]);
    return placed;
  }
}

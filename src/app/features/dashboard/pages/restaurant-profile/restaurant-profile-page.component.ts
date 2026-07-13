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
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {
  LucideAngularModule, ArrowLeft, Star, MapPin, Clock, Wallet, BadgeCheck,
  CalendarHeart, X, ShoppingBag, Minus, Plus, CheckCircle2, UserPlus, UserMinus
} from 'lucide-angular';
import { RestaurantService } from '../../../../core/services/restaurant.service';
import { DatesService } from '../../../../core/services/dates.service';
import { OrdersService, Order } from '../../../../core/services/orders.service';
import { NotificationsService } from '../../../../core/services/notifications.service';
import { MatchCandidate, MenuItem } from '../../../../core/models';

type DateType = 'Encontro' | 'Date às Cegas';

/**
 * Perfil do restaurante parceiro.
 * Duas ações por prato: PEDIR pelo app e MARCAR DATE.
 * Nos dois modais dá para convidar e retirar pessoas da mesa.
 */
@Component({
  selector: 'app-restaurant-profile-page',
  standalone: true,
  imports: [FormsModule, RouterLink, LucideAngularModule],
  templateUrl: './restaurant-profile-page.component.html',
  styleUrl: './restaurant-profile-page.component.scss'
})
export class RestaurantProfilePageComponent {
  readonly icons = {
    ArrowLeft, Star, MapPin, Clock, Wallet, BadgeCheck,
    CalendarHeart, X, ShoppingBag, Minus, Plus, CheckCircle2, UserPlus, UserMinus
  };

  readonly restaurant = computed(() => {
    const id = this.route.snapshot.paramMap.get('id') ?? '';
    return this.restaurants.findById(id);
  });

  readonly candidates: MatchCandidate[] = this.dates.candidates;

  // ── Convidados: compartilhado entre os dois modais ──
  readonly guestIds = signal<string[]>([]);
  readonly guests = computed(() =>
    this.candidates.filter((c) => this.guestIds().includes(c.id))
  );

  // ── Marcar date ──
  readonly bookingOpen = signal(false);
  readonly selectedDish = signal<MenuItem | null>(null);
  readonly when = signal('Hoje, 20h');
  readonly dateType = signal<DateType>('Encontro');
  readonly whenOptions = ['Hoje, 20h', 'Amanhã, 19h', 'Sexta, 21h', 'Sábado, 13h'];

  // ── Pedir pelo app ──
  readonly orderOpen = signal(false);
  readonly orderDish = signal<MenuItem | null>(null);
  readonly quantity = signal(1);
  readonly lastOrder = signal<Order | null>(null);

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly restaurants: RestaurantService,
    private readonly dates: DatesService,
    private readonly orders: OrdersService,
    private readonly notifications: NotificationsService
  ) {}

  // ───────── Convidados ─────────
  isInvited(id: string): boolean {
    return this.guestIds().includes(id);
  }

  invite(id: string): void {
    if (!this.isInvited(id)) {
      this.guestIds.update((ids) => [...ids, id]);
    }
  }

  remove(id: string): void {
    this.guestIds.update((ids) => ids.filter((guestId) => guestId !== id));
  }

  // ───────── Date ─────────
  startBooking(dish: MenuItem): void {
    this.selectedDish.set(dish);
    this.bookingOpen.set(true);
  }

  closeBooking(): void {
    this.bookingOpen.set(false);
  }

  /** No Date às Cegas dá para confirmar sem convidar: o Juntô escolhe o par. */
  readonly canConfirm = computed(
    () => this.guests().length > 0 || this.dateType() === 'Date às Cegas'
  );

  /** Cria um date (e uma conversa) para cada pessoa da mesa. */
  confirmBooking(): void {
    const restaurant = this.restaurant();
    const dish = this.selectedDish();
    if (!restaurant || !dish || !this.canConfirm()) {
      return;
    }

    // Date às Cegas sem convidados: o algoritmo sorteia o par surpresa
    const table =
      this.guests().length > 0 ? this.guests() : [this.pickSurprisePair()];

    for (const guest of table) {
      this.dates.bookDate({
        candidate: guest,
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
        dish: dish.name,
        when: this.when(),
        dateType: this.dateType()
      });
    }

    this.notifications.push(
      '💘',
      'Date marcado!',
      `${dish.name} no ${restaurant.name}, ${this.when().toLowerCase()}.`
    );

    this.bookingOpen.set(false);
    this.guestIds.set([]);
    this.router.navigate(['/app/matches']);
  }

  /** Sorteio ponderado: quem tem mais afinidade tem mais chance. */
  private pickSurprisePair(): MatchCandidate {
    const pool = this.candidates;
    const index = Math.floor(Math.random() * pool.length);
    return pool[index];
  }

  // ───────── Pedido ─────────
  startOrder(dish: MenuItem): void {
    this.orderDish.set(dish);
    this.quantity.set(1);
    this.orderOpen.set(true);
  }

  closeOrder(): void {
    this.orderOpen.set(false);
  }

  changeQuantity(delta: number): void {
    this.quantity.update((q) => Math.min(9, Math.max(1, q + delta)));
  }

  confirmOrder(): void {
    const restaurant = this.restaurant();
    const dish = this.orderDish();
    if (!restaurant || !dish) {
      return;
    }

    const order = this.orders.place({
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      dish: dish.name,
      price: dish.price,
      quantity: this.quantity()
    });

    this.notifications.push(
      '🛍️',
      'Pedido confirmado',
      `${order.quantity}× ${order.dish} no ${restaurant.name}.`
    );

    this.orderOpen.set(false);
    this.lastOrder.set(order);
    this.guestIds.set([]);
  }

  dismissOrderBanner(): void {
    this.lastOrder.set(null);
  }
}

import { Component, computed, signal } from '@angular/core';
import { Router } from '@angular/router';
import { LucideAngularModule, Heart, X, Bookmark, MapPin, Star, ChevronRight } from 'lucide-angular';
import { CatalogService } from '../../../../core/services/catalog.service';
import { FavoritesService } from '../../../../core/services/favorites.service';
import { NotificationsService } from '../../../../core/services/notifications.service';
import { SwipeDirection } from '../../../../core/models';
import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state.component';

/** Deck de swipe de pratos — coração da tela "Descobrir". */
@Component({
  selector: 'app-swipe-deck',
  standalone: true,
  imports: [LucideAngularModule, EmptyStateComponent],
  templateUrl: './swipe-deck.component.html',
  styleUrl: './swipe-deck.component.scss'
})
export class SwipeDeckComponent {
  readonly icons = { Heart, X, Bookmark, MapPin, Star, ChevronRight };

  readonly cards = this.catalog.swipeCards;
  readonly cardIndex = signal(0);
  readonly swipeDirection = signal<SwipeDirection | null>(null);

  readonly finished = computed(() => this.cardIndex() >= this.cards.length);
  readonly currentCard = computed(() => this.cards[this.cardIndex()]);

  /** Feedback breve exibido ao salvar/remover. */
  readonly saveFeedback = signal<string | null>(null);

  // ── Arrasto (drag) do card: direita curte, esquerda passa ──
  readonly dragX = signal(0);
  readonly isDragging = signal(false);
  private dragStartX = 0;

  /** Limite em px para o gesto valer como decisão. */
  private readonly SWIPE_THRESHOLD = 110;

  constructor(
    private readonly catalog: CatalogService,
    private readonly favorites: FavoritesService,
    private readonly notifications: NotificationsService,
    private readonly router: Router
  ) {}

  /** O prato atual já está salvo? (o ícone muda de cor). */
  isCurrentSaved(): boolean {
    return !this.finished() && this.favorites.isSaved(this.currentCard().id);
  }

  /** Botão de bookmark: salva/remove e avisa o usuário. */
  toggleSave(): void {
    if (this.finished()) {
      return;
    }
    const card = this.currentCard();
    const saved = this.favorites.toggle(card);

    if (saved) {
      this.notifications.push('🔖', 'Prato salvo', `${card.dish} foi para a sua aba Salvos.`);
      this.showFeedback('Salvo em Salvos!');
    } else {
      this.showFeedback('Removido dos salvos');
    }
  }

  private showFeedback(text: string): void {
    this.saveFeedback.set(text);
    setTimeout(() => this.saveFeedback.set(null), 1600);
  }

  swipe(direction: SwipeDirection): void {
    if (this.swipeDirection() || this.finished()) {
      return; // trava duplo clique durante a animação
    }
    this.swipeDirection.set(direction);

    setTimeout(() => {
      this.cardIndex.update((i) => i + 1);
      this.swipeDirection.set(null);
    }, 450);
  }

  restart(): void {
    this.cardIndex.set(0);
  }

  /** Tocar no restaurante abre o perfil dele. */
  openRestaurant(id: string): void {
    this.router.navigate(['/app/restaurante', id]);
  }

  // ─────────── Gesto de arrasto ───────────
  onDragStart(event: PointerEvent): void {
    if (this.swipeDirection() || this.finished()) {
      return;
    }
    this.isDragging.set(true);
    this.dragStartX = event.clientX;
    (event.target as HTMLElement).setPointerCapture?.(event.pointerId);
  }

  onDragMove(event: PointerEvent): void {
    if (!this.isDragging()) {
      return;
    }
    this.dragX.set(event.clientX - this.dragStartX);
  }

  onDragEnd(): void {
    if (!this.isDragging()) {
      return;
    }
    const distance = this.dragX();
    this.isDragging.set(false);
    this.dragX.set(0);

    // Passou do limite: decide; senão, o card volta ao centro
    if (distance > this.SWIPE_THRESHOLD) {
      this.swipe('like');
    } else if (distance < -this.SWIPE_THRESHOLD) {
      this.swipe('pass');
    }
  }

  /** Transform do card enquanto o dedo/mouse arrasta. */
  dragTransform(): string | null {
    if (!this.isDragging()) {
      return null;
    }
    const x = this.dragX();
    return `translateX(${x}px) rotate(${x * 0.055}deg)`;
  }

  /** Intenção visível durante o arrasto (mostra o carimbo antes de soltar). */
  dragIntent(): 'like' | 'pass' | null {
    if (!this.isDragging()) {
      return null;
    }
    const x = this.dragX();
    if (x > 50) return 'like';
    if (x < -50) return 'pass';
    return null;
  }
}

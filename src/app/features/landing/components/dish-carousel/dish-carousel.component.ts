import { Component, EventEmitter, OnDestroy, OnInit, Output, computed, signal } from '@angular/core';
import { LucideAngularModule, ChevronLeft, ChevronRight, MapPin, Star } from 'lucide-angular';
import { RestaurantService } from '../../../../core/services/restaurant.service';
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component';

interface CarouselDish {
  name: string;
  image: string;
  price: string;
  match: number;
  restaurantId: string;
  restaurantName: string;
  neighborhood: string;
  rating: number;
}

/**
 * Carrossel de pratos dos restaurantes parceiros.
 * Mostra 3 pratos por vez no desktop e 1 no mobile; avança sozinho
 * e pausa quando o mouse está sobre a esteira.
 */
@Component({
  selector: 'app-dish-carousel',
  standalone: true,
  imports: [LucideAngularModule, SectionHeadingComponent],
  templateUrl: './dish-carousel.component.html',
  styleUrl: './dish-carousel.component.scss'
})
export class DishCarouselComponent implements OnInit, OnDestroy {
  readonly icons = { ChevronLeft, ChevronRight, MapPin, Star };

  /** Um prato-destaque por parceiro + o melhor match geral — carrossel curto. */
  readonly dishes: CarouselDish[] = this.restaurants
    .list()
    .flatMap((restaurant) =>
      restaurant.menu.map((item) => ({
        name: item.name,
        image: item.image,
        price: item.price,
        match: item.match,
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
        neighborhood: restaurant.neighborhood,
        rating: restaurant.rating
      }))
    )
    .sort((a, b) => b.match - a.match)
    .slice(0, 6);

  readonly position = signal(0);

  /**
   * Cada passo desloca UM card. A largura do card muda por breakpoint
   * (100% / 50% / 33,3%), então o deslocamento usa a variável CSS
   * --card-w definida no SCSS — e não 100% fixo (bug da versão anterior,
   * que empurrava a esteira inteira para fora da tela).
   */
  readonly trackTransform = computed(
    () => `translateX(calc(${this.position()} * -1 * var(--card-w)))`
  );

  /** Última posição que ainda mantém a esteira preenchida. */
  private get maxPosition(): number {
    return Math.max(0, this.dishes.length - 1);
  }

  private timerId: ReturnType<typeof setInterval> | null = null;

  @Output() signUpRequested = new EventEmitter<void>();

  constructor(private readonly restaurants: RestaurantService) {}

  ngOnInit(): void {
    this.startAutoplay();
  }

  ngOnDestroy(): void {
    this.stopAutoplay();
  }

  prev(): void {
    this.position.update((p) => (p === 0 ? this.maxPosition : p - 1));
    this.startAutoplay();
  }

  next(): void {
    this.position.update((p) => (p >= this.maxPosition ? 0 : p + 1));
    this.startAutoplay();
  }

  /** Na landing, o prato convida ao cadastro — o perfil fica dentro do app. */
  openRestaurant(id: string): void {
    this.signUpRequested.emit();
  }

  startAutoplay(): void {
    this.stopAutoplay();
    this.timerId = setInterval(() => {
      this.position.update((p) => (p >= this.maxPosition ? 0 : p + 1));
    }, 3200);
  }

  stopAutoplay(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }
}

import { Component, EventEmitter, OnDestroy, OnInit, Output, signal } from '@angular/core';
import {
  LucideAngularModule, Flame, ArrowRight, MapPin, Heart, X, ChevronLeft, ChevronRight
} from 'lucide-angular';
import { CatalogService } from '../../../../core/services/catalog.service';
import { OrangeButtonComponent } from '../../../../shared/components/orange-button/orange-button.component';

/**
 * Hero da landing: frase de impacto, marca em destaque e carrossel de pratos
 * em formato de card de swipe — arraste para a direita (curtir) ou
 * esquerda (passar) para trocar o slide.
 */
@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [LucideAngularModule, OrangeButtonComponent],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.scss'
})
export class HeroSectionComponent implements OnInit, OnDestroy {
  @Output() signUpRequested = new EventEmitter<void>();

  readonly icons = { Flame, ArrowRight, MapPin, Heart, X, ChevronLeft, ChevronRight };

  readonly slides = this.catalog.carouselSlides;
  readonly slideIndex = signal(0);

  readonly stats = [
    { n: '48k+', label: 'Usuários ativos' },
    { n: '2.3k+', label: 'Matches' },
    { n: '380+', label: 'Restaurantes' }
  ];

  // ── Gesto de arrasto: direita curte, esquerda passa ──
  readonly dragX = signal(0);
  readonly isDragging = signal(false);
  private dragStartX = 0;
  private readonly SWIPE_THRESHOLD = 90;

  private timerId: ReturnType<typeof setInterval> | null = null;

  constructor(private readonly catalog: CatalogService) {}

  ngOnInit(): void {
    this.resetTimer();
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }

  // ───────── Carrossel ─────────
  prev(): void {
    this.slideIndex.update((i) => (i - 1 + this.slides.length) % this.slides.length);
    this.resetTimer();
  }

  next(): void {
    this.slideIndex.update((i) => (i + 1) % this.slides.length);
    this.resetTimer();
  }

  goTo(index: number): void {
    this.slideIndex.set(index);
    this.resetTimer();
  }

  // ───────── Gesto de arrasto ─────────
  onDragStart(event: PointerEvent): void {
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

    // Passou do limiar em qualquer direção: avança a vitrine
    if (Math.abs(distance) > this.SWIPE_THRESHOLD) {
      this.next();
    }
  }

  /** Transform do card enquanto arrasta (segue o ponteiro com leve rotação). */
  dragTransform(): string | null {
    if (!this.isDragging()) {
      return null;
    }
    const x = this.dragX();
    return `translateX(${x}px) rotate(${x * 0.05}deg)`;
  }

  /** Qual carimbo mostrar durante o arrasto. */
  dragIntent(): 'like' | 'pass' | null {
    if (!this.isDragging()) {
      return null;
    }
    const x = this.dragX();
    if (x > 40) return 'like';
    if (x < -40) return 'pass';
    return null;
  }

  // ───────── Autoplay ─────────
  private resetTimer(): void {
    this.clearTimer();
    this.timerId = setInterval(() => {
      this.slideIndex.update((i) => (i + 1) % this.slides.length);
    }, 3800);
  }

  private clearTimer(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }
}

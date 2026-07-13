import { Component } from '@angular/core';
import { LucideAngularModule, Star } from 'lucide-angular';
import { CatalogService } from '../../../../core/services/catalog.service';
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component';

/** Seção de depoimentos "Experiências Reais". */
@Component({
  selector: 'app-reviews-section',
  standalone: true,
  imports: [LucideAngularModule, SectionHeadingComponent],
  templateUrl: './reviews-section.component.html',
  styleUrl: './reviews-section.component.scss'
})
export class ReviewsSectionComponent {
  readonly reviews = this.catalog.reviews;
  readonly starIcon = Star;

  constructor(private readonly catalog: CatalogService) {}

  /** Gera um array iterável de acordo com a quantidade de estrelas. */
  starsOf(count: number): number[] {
    return Array.from({ length: count }, (_, i) => i);
  }
}

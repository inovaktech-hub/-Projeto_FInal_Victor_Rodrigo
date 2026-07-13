import { Component } from '@angular/core';
import { CatalogService } from '../../../../core/services/catalog.service';
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component';

/** Seção "Como Funciona" — as 3 etapas do fluxo do Juntô. */
@Component({
  selector: 'app-how-it-works-section',
  standalone: true,
  imports: [SectionHeadingComponent],
  templateUrl: './how-it-works-section.component.html',
  styleUrl: './how-it-works-section.component.scss'
})
export class HowItWorksSectionComponent {
  readonly steps = this.catalog.howItWorksSteps;

  constructor(private readonly catalog: CatalogService) {}
}

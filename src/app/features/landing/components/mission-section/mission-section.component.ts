import { Component } from '@angular/core';
import { CatalogService } from '../../../../core/services/catalog.service';
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component';

/** Seção "Missão & Valores" com colagem de fotos. */
@Component({
  selector: 'app-mission-section',
  standalone: true,
  imports: [SectionHeadingComponent],
  templateUrl: './mission-section.component.html',
  styleUrl: './mission-section.component.scss'
})
export class MissionSectionComponent {
  readonly values = this.catalog.companyValues;

  readonly collagePhotos = [
    {
      src: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400&h=600&fit=crop&auto=format',
      alt: 'Ambiente de restaurante à noite',
      tall: true
    },
    {
      src: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=280&fit=crop&auto=format',
      alt: 'Prato gourmet',
      tall: false
    },
    {
      src: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=400&h=280&fit=crop&auto=format',
      alt: 'Pessoas jantando',
      tall: false
    }
  ];

  constructor(private readonly catalog: CatalogService) {}
}

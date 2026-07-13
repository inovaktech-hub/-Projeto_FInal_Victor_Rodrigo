import { Component, Input } from '@angular/core';

/** Par "rótulo + título" que abre cada seção da landing page. */
@Component({
  selector: 'app-section-heading',
  standalone: true,
  templateUrl: './section-heading.component.html',
  styleUrl: './section-heading.component.scss'
})
export class SectionHeadingComponent {
  @Input({ required: true }) label = '';
  @Input({ required: true }) title = '';
}

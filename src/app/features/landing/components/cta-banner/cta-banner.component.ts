import { Component, EventEmitter, Output } from '@angular/core';
import { LucideAngularModule, ArrowRight } from 'lucide-angular';

/** Banner final de conversão da landing page. */
@Component({
  selector: 'app-cta-banner',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './cta-banner.component.html',
  styleUrl: './cta-banner.component.scss'
})
export class CtaBannerComponent {
  @Output() signUpRequested = new EventEmitter<void>();
  readonly arrowIcon = ArrowRight;
}

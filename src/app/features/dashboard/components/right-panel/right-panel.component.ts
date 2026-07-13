import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, Utensils, Clock, Sparkles } from 'lucide-angular';
import { DatesService } from '../../../../core/services/dates.service';

/**
 * Painel lateral direito: agenda real do usuário.
 * Começa vazio — só mostra encontros que ele mesmo marcou.
 */
@Component({
  selector: 'app-right-panel',
  standalone: true,
  imports: [LucideAngularModule, RouterLink],
  templateUrl: './right-panel.component.html',
  styleUrl: './right-panel.component.scss'
})
export class RightPanelComponent {
  readonly icons = { Utensils, Clock, Sparkles };
  readonly upcomingDates = this.dates.upcomingDates;

  constructor(private readonly dates: DatesService) {}
}

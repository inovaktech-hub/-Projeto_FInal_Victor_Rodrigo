import {
  AfterViewChecked, Component, ElementRef, EventEmitter, Output, ViewChild, signal
} from '@angular/core';
import { Router } from '@angular/router';
import { LucideAngularModule, ChefHat, X, Send, ArrowRight } from 'lucide-angular';
import { ChefAiService } from '../../../../core/services/chef-ai.service';

/**
 * Painel de chat do Chef AI.
 * O usuário conversa em linguagem natural; o service interpreta a intenção
 * e devolve sugestões com link direto para o perfil do restaurante.
 */
@Component({
  selector: 'app-chef-ai-panel',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './chef-ai-panel.component.html',
  styleUrl: './chef-ai-panel.component.scss'
})
export class ChefAiPanelComponent implements AfterViewChecked {
  @Output() closed = new EventEmitter<void>();
  @ViewChild('scrollArea') scrollArea?: ElementRef<HTMLDivElement>;

  readonly icons = { ChefHat, X, Send, ArrowRight };
  readonly draft = signal('');

  readonly messages = this.chef.messages;
  readonly thinking = this.chef.thinking;

  /** Sugestões rápidas para quem não sabe o que digitar. */
  readonly quickPrompts = [
    'Date romântico gastando pouco',
    'Melhor japonês da cidade',
    'Onde comer moqueca?'
  ];

  constructor(
    private readonly chef: ChefAiService,
    private readonly router: Router
  ) {}

  ngAfterViewChecked(): void {
    // Mantém a última mensagem visível
    const el = this.scrollArea?.nativeElement;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }

  send(): void {
    this.chef.send(this.draft());
    this.draft.set('');
  }

  ask(prompt: string): void {
    this.chef.send(prompt);
  }

  onInput(event: Event): void {
    this.draft.set((event.target as HTMLInputElement).value);
  }

  openSuggestion(id: string): void {
    this.closed.emit();
    this.router.navigate(['/app/restaurante', id]);
  }
}

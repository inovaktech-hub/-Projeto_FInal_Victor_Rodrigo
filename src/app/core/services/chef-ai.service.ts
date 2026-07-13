/*
K-TECH STARTUP - PROPRIETARY AND CONFIDENTIAL
PROJETO: JUNTÔ
Copyright (c) 2026 Victor Rodrigo dos Santos Ribeiro / K-Tech.
Todos os direitos reservados.

AVISO LEGAL PARA AVALIAÇÃO ACADÊMICA (SENAI):
Este código-fonte referente ao projeto "Juntô" é disponibilizado estritamente para fins de 
avaliação técnica e acadêmica pelo corpo docente/avaliadores do SENAI.

É expressamente proibida a cópia, clonagem, extração de código, modificação, distribuição, 
uso comercial ou reprodução total ou parcial desta interface, lógica ou arquitetura sem a 
autorização prévia e por escrito do inventor (Victor Rodrigo dos Santos Ribeiro) e da K-Tech.
*/

import { Injectable, signal } from '@angular/core';
import { RestaurantService } from './restaurant.service';
import { Restaurant } from '../models';

export interface ChefMessage {
  id: string;
  author: 'user' | 'chef';
  text: string;
  time: string;
  /** Restaurante sugerido junto da resposta (abre o perfil). */
  suggestionId?: string;
  suggestionName?: string;
}

/**
 * Chef AI — assistente conversacional do Juntô.
 * Nesta fase o motor é local: interpreta a intenção por palavras-chave
 * e cruza com os dados reais dos parceiros (cozinha, bairro, preço, clima).
 * Na produção, este service passa a chamar a API RAG (embeddings) —
 * a interface do chat não muda.
 */
@Injectable({ providedIn: 'root' })
export class ChefAiService {
  private readonly history = signal<ChefMessage[]>([
    {
      id: 'hello',
      author: 'chef',
      text:
        'Olá! Sou o Chef AI do Juntô 👨‍🍳 Me diga o que procura — por exemplo: ' +
        '"date romântico gastando pouco", "melhor japonês da cidade" ou "onde comer moqueca".',
      time: this.now()
    }
  ]);

  readonly messages = this.history.asReadonly();
  readonly thinking = signal(false);

  constructor(private readonly restaurants: RestaurantService) {}

  /** Recebe a mensagem do usuário e responde após uma pausa "de digitação". */
  send(text: string): void {
    const clean = text.trim();
    if (!clean || this.thinking()) {
      return;
    }

    this.push({ author: 'user', text: clean });
    this.thinking.set(true);

    setTimeout(() => {
      const reply = this.answer(clean.toLowerCase());
      this.push(reply);
      this.thinking.set(false);
    }, 900);
  }

  // ─────────────────────────────────────────────
  // Motor de intenção (versão local do futuro RAG)
  // ─────────────────────────────────────────────
  private answer(query: string): Omit<ChefMessage, 'id' | 'time'> {
    const places = this.restaurants.list();

    // 1. Detecta filtros na frase
    const wantsCheap = /barat|pouco|econ[oô]m|em conta/.test(query);
    const wantsRomantic = /rom[aâ]nt|date|encontro|namor|a dois/.test(query);
    const wantsJapanese = /japon|sushi|sashimi|omakase/.test(query);
    const wantsBahian = /baian|moqueca|dend[eê]|acaraj|bob[oó]/.test(query);
    const wantsItalian = /italian|massa|risoto|pasta/.test(query);
    const neighborhood = places.find((p) => query.includes(p.neighborhood.toLowerCase()));
    const greeting = /^(oi|ol[aá]|bom dia|boa tarde|boa noite|e a[ií])/.test(query);

    if (greeting && query.length < 20) {
      return {
        author: 'chef',
        text: 'Oi! 👋 Me conta o clima que você procura — romântico, animado, econômico — ou uma cozinha, que eu encontro a mesa certa em Salvador.'
      };
    }

    // 2. Pontua cada restaurante conforme a intenção
    const scored = places
      .map((place) => ({ place, score: this.score(place, { wantsCheap, wantsRomantic, wantsJapanese, wantsBahian, wantsItalian, neighborhood }) }))
      .sort((a, b) => b.score - a.score);

    const best = scored[0];

    // 3. Nenhum sinal claro: pede mais contexto
    if (best.score === 0) {
      return {
        author: 'chef',
        text:
          'Hmm, não achei um filtro claro nessa frase 🤔 Tenta me dizer a cozinha (baiana, italiana, japonesa), ' +
          'o clima (romântico, descontraído) ou quanto quer gastar, que eu cruzo com os cardápios dos parceiros.'
      };
    }

    const place = best.place;
    const dish = place.menu[0];
    const reasons: string[] = [];
    if (wantsRomantic && place.tags.includes('Romântico')) reasons.push('clima perfeito para um date');
    if (wantsCheap) reasons.push(`faixa de ${place.priceRange.toLowerCase()}`);
    if (neighborhood) reasons.push(`fica no ${place.neighborhood}`);
    if (wantsBahian) reasons.push('dendê do jeito tradicional');
    if (wantsJapanese) reasons.push('balcão omakase com pesca do dia');
    if (wantsItalian) reasons.push('massas frescas feitas na casa');

    const reasonText = reasons.length > 0 ? ` — ${reasons.join(', ')}` : '';

    return {
      author: 'chef',
      text:
        `Encontrei! Minha sugestão é o ${place.name} (${place.neighborhood}, nota ${place.rating})${reasonText}. ` +
        `Prova o ${dish.name} (${dish.price}), é ${dish.match}% compatível com o seu paladar. Quer abrir o perfil e marcar por lá?`,
      suggestionId: place.id,
      suggestionName: place.name
    };
  }

  /** Peso de cada sinal detectado na frase. */
  private score(
    place: Restaurant,
    intent: {
      wantsCheap: boolean; wantsRomantic: boolean; wantsJapanese: boolean;
      wantsBahian: boolean; wantsItalian: boolean; neighborhood?: Restaurant;
    }
  ): number {
    let score = 0;
    if (intent.wantsJapanese && place.cuisine.toLowerCase().includes('japonesa')) score += 5;
    if (intent.wantsBahian && place.cuisine.toLowerCase().includes('baiana')) score += 5;
    if (intent.wantsItalian && place.cuisine.toLowerCase().includes('italiana')) score += 5;
    if (intent.neighborhood?.id === place.id) score += 4;
    if (intent.wantsRomantic && place.tags.includes('Romântico')) score += 3;
    if (intent.wantsRomantic) score += 1; // qualquer parceiro serve para um date
    if (intent.wantsCheap) {
      // menor preço mínimo da faixa pontua mais
      const min = parseInt(place.priceRange.replace(/\D+/, ''), 10) || 99;
      score += min <= 45 ? 3 : min <= 65 ? 1 : 0;
    }
    return score;
  }

  private push(message: Omit<ChefMessage, 'id' | 'time'>): void {
    this.history.update((list) => [
      ...list,
      { ...message, id: `chef-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, time: this.now() }
    ]);
  }

  private now(): string {
    return new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }
}

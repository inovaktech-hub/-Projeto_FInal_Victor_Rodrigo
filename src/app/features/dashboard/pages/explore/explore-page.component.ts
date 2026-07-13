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

import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {
  LucideAngularModule, Search, Star, MapPin, BadgeCheck, ChevronRight, Utensils
} from 'lucide-angular';
import { RestaurantService } from '../../../../core/services/restaurant.service';

/**
 * Aba Explorar: todos os restaurantes parceiros de Salvador.
 * Cada card abre o perfil do restaurante, onde dá para pedir
 * um prato ou marcar um date.
 */
@Component({
  selector: 'app-explore-page',
  standalone: true,
  imports: [RouterLink, FormsModule, LucideAngularModule],
  templateUrl: './explore-page.component.html',
  styleUrl: './explore-page.component.scss'
})
export class ExplorePageComponent {
  readonly icons = { Search, Star, MapPin, BadgeCheck, ChevronRight, Utensils };

  readonly query = signal('');
  readonly activeTag = signal<string>('Todos');

  readonly allRestaurants = this.restaurants.list();

  /** Filtros rápidos gerados a partir das tags dos parceiros. */
  readonly tags = ['Todos', ...new Set(this.allRestaurants.flatMap((r) => r.tags))];

  /** Busca por nome/bairro/cozinha + filtro de tag. */
  readonly filtered = computed(() => {
    const term = this.query().trim().toLowerCase();
    const tag = this.activeTag();

    return this.allRestaurants.filter((r) => {
      const matchesTag = tag === 'Todos' || r.tags.includes(tag);
      const haystack = `${r.name} ${r.neighborhood} ${r.cuisine}`.toLowerCase();
      const matchesTerm = term === '' || haystack.includes(term);
      return matchesTag && matchesTerm;
    });
  });

  constructor(private readonly restaurants: RestaurantService) {}
}

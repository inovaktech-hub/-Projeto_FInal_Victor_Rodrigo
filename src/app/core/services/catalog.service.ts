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

import { Injectable } from '@angular/core';
import {
  CarouselSlide, SwipeCard, NavItem,
  HowItWorksStep, CompanyValue, Review
} from '../models';

/**
 * Catálogo de conteúdo do protótipo (dados mockados do Figma).
 * Centralizar aqui facilita a futura troca por chamadas HTTP
 * (ex.: recomendações reais do Chef AI via RAG).
 */
@Injectable({ providedIn: 'root' })
export class CatalogService {
  readonly carouselSlides: CarouselSlide[] = [
    {
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&h=700&fit=crop&auto=format',
      dish: 'Jantar a Dois',
      restaurant: 'Osteria dei Mori · Rio Vermelho',
      match: 97
    },
    {
      image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=900&h=700&fit=crop&auto=format',
      dish: 'Moqueca de Camarão da Chef',
      restaurant: 'Sabores da Bahia · Pelourinho',
      match: 94
    },
    {
      image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=900&h=700&fit=crop&auto=format',
      dish: 'Sashimi Omakase',
      restaurant: 'Kuro Sushi · Horto Florestal',
      match: 91
    }
  ];

  readonly howItWorksSteps: HowItWorksStep[] = [
    {
      emoji: '👁️',
      step: '01',
      title: 'Escolha com os olhos',
      desc: 'Deslize para a direita nos pratos que te fazem salivar. Nosso algoritmo aprende seus gostos a cada swipe.'
    },
    {
      emoji: '🔥',
      step: '02',
      title: 'O Match Perfeito',
      desc: 'Encontre pessoas que querem provar a mesma comida. Gustos em comum, conexão garantida.'
    },
    {
      emoji: '🍽️',
      step: '03',
      title: 'Juntô e Misturou',
      desc: 'Escolha entre um encontro normal ou um Date às Cegas e viva uma experiência gastronômica inesquecível.'
    }
  ];

  readonly companyValues: CompanyValue[] = [
    { symbol: '✦', title: 'Autenticidade', desc: 'Sem filtros artificiais. Só sabores reais e conexões verdadeiras.' },
    { symbol: '🛡', title: 'Segurança', desc: 'Encontros apenas em locais parceiros e verificados. Sua segurança é sagrada.' },
    { symbol: '🌎', title: 'Diversidade', desc: 'De acarajé a sushi. Toda cozinha tem uma história para contar.' },
    { symbol: '⚡', title: 'Inovação', desc: 'A tecnologia mais saborosa do Brasil, em constante evolução.' }
  ];

  readonly reviews: Review[] = [
    {
      name: 'Mariana L.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&auto=format',
      text: 'Conheci meu namorado pelo Juntô! A gente deu match no mesmo prato de moqueca e foi paixão à primeira garfada.',
      stars: 5,
      tag: 'Namoro'
    },
    {
      name: 'Rafael S.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&auto=format',
      text: 'App incrível. Encontrei amigos para dividir restaurantes novos que eu nunca teria coragem de ir sozinho.',
      stars: 5,
      tag: 'Amizade'
    },
    {
      name: 'Fernanda M.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&auto=format',
      text: 'O Date às Cegas foi a melhor experiência que já tive. Saí de lá com uma amiga nova e descobri meu restaurante favorito!',
      stars: 5,
      tag: 'Date às Cegas'
    },
    {
      name: 'Lucas P.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&auto=format',
      text: 'Finalmente um app que entende que a melhor forma de conhecer alguém é compartilhando uma boa mesa.',
      stars: 5,
      tag: 'Gastronomia'
    }
  ];

  readonly swipeCards: SwipeCard[] = [
    {
      id: 1,
      restaurantId: 'osteria-dei-mori',
      image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=500&h=680&fit=crop&auto=format',
      dish: 'Risoto de Funghi Porcini',
      restaurant: 'Osteria dei Mori',
      neighborhood: 'Bela Vista',
      match: 97,
      tags: ['Italiana', 'Romântico', 'Sofisticado'],
      rating: 4.9,
      price: 'R$ 78'
    },
    {
      id: 2,
      restaurantId: 'sabores-da-bahia',
      image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=500&h=680&fit=crop&auto=format',
      dish: 'Moqueca de Camarão da Chef',
      restaurant: 'Sabores da Bahia',
      neighborhood: 'Liberdade',
      match: 94,
      tags: ['Baiana', 'Autêntico', 'Picante'],
      rating: 4.8,
      price: 'R$ 55'
    },
    {
      id: 3,
      restaurantId: 'kuro-sushi',
      image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&h=680&fit=crop&auto=format',
      dish: 'Sashimi Omakase',
      restaurant: 'Kuro Sushi',
      neighborhood: 'Liberdade',
      match: 91,
      tags: ['Japonesa', 'Minimalista', 'Premium'],
      rating: 5.0,
      price: 'R$ 120'
    }
  ];



  readonly navItems: NavItem[] = [
    { id: 'discover', icon: 'home', label: 'Descobrir' },
    { id: 'matches', icon: 'message-square', label: 'Matches' },
    { id: 'settings', icon: 'settings', label: 'Config' }
  ];
}

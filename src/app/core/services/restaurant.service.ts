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
import { Restaurant } from '../models';

/**
 * Catálogo de restaurantes parceiros (Salvador).
 * Cada restaurante tem um perfil próprio, acessível ao tocar no nome
 * em qualquer card do app.
 */
@Injectable({ providedIn: 'root' })
export class RestaurantService {
  private readonly restaurants: Restaurant[] = [
    {
      id: 'osteria-dei-mori',
      name: 'Osteria dei Mori',
      cuisine: 'Italiana contemporânea',
      neighborhood: 'Rio Vermelho',
      cover: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1200&h=600&fit=crop&auto=format',
      about:
        'Massas frescas feitas na casa e uma adega pequena, mas bem escolhida. Luz baixa, mesas para dois e cozinha aberta — o tipo de lugar em que a conversa rende.',
      rating: 4.9,
      reviewCount: 312,
      priceRange: 'R$ 60 – R$ 110 por pessoa',
      address: 'Rua da Paciência, 240 · Rio Vermelho, Salvador',
      hours: 'Ter a dom · 18h às 00h',
      tags: ['Romântico', 'Italiana', 'Adega'],
      topMatch: true,
      menu: [
        {
          name: 'Risoto de Funghi Porcini',
          description: 'Arbóreo, funghi porcini seco hidratado no vinho branco e parmesão de 24 meses.',
          price: 'R$ 78',
          image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&h=300&fit=crop&auto=format',
          match: 97
        },
        {
          name: 'Cacio e Pepe',
          description: 'Tonnarelli, pecorino romano e pimenta-do-reino moída na hora. Três ingredientes, zero atalhos.',
          price: 'R$ 62',
          image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop&auto=format',
          match: 88
        }
      ]
    },
    {
      id: 'sabores-da-bahia',
      name: 'Sabores da Bahia',
      cuisine: 'Baiana autoral',
      neighborhood: 'Pelourinho',
      cover: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=1200&h=600&fit=crop&auto=format',
      about:
        'Receitas de dendê feitas do jeito antigo, com pimenta servida à parte. Casarão colonial, música ao vivo às sextas e o melhor azeite de dendê artesanal da cidade.',
      rating: 4.8,
      reviewCount: 528,
      priceRange: 'R$ 40 – R$ 80 por pessoa',
      address: 'Largo do Cruzeiro de São Francisco, 12 · Pelourinho, Salvador',
      hours: 'Todos os dias · 12h às 23h',
      tags: ['Baiana', 'Autêntico', 'Música ao vivo'],
      topMatch: true,
      menu: [
        {
          name: 'Moqueca de Camarão da Chef',
          description: 'Camarão rosa, leite de coco fresco, dendê artesanal e pimenta de cheiro. Serve dois.',
          price: 'R$ 55',
          image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&h=300&fit=crop&auto=format',
          match: 94
        },
        {
          name: 'Bobó de Camarão',
          description: 'Aipim cremoso, camarão graúdo e coentro colhido no dia.',
          price: 'R$ 49',
          image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&h=300&fit=crop&auto=format',
          match: 90
        }
      ]
    },
    {
      id: 'kuro-sushi',
      name: 'Kuro Sushi',
      cuisine: 'Japonesa · Omakase',
      neighborhood: 'Horto Florestal',
      cover: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=600&fit=crop&auto=format',
      about:
        'Balcão de dez lugares, menu que muda conforme a pesca do dia e um itamae que explica cada peça. Reserve com antecedência.',
      rating: 5.0,
      reviewCount: 141,
      priceRange: 'R$ 110 – R$ 190 por pessoa',
      address: 'Rua Rio Grande do Sul, 88 · Horto Florestal, Salvador',
      hours: 'Qua a sáb · 19h às 23h',
      tags: ['Japonesa', 'Premium', 'Balcão'],
      topMatch: false,
      menu: [
        {
          name: 'Sashimi Omakase',
          description: 'Doze cortes escolhidos pelo itamae conforme a pesca do dia.',
          price: 'R$ 120',
          image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop&auto=format',
          match: 91
        },
        {
          name: 'Niguiri de Vieira Maçaricada',
          description: 'Vieira selada no maçarico, raspa de yuzu e sal marinho.',
          price: 'R$ 38',
          image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop&auto=format',
          match: 86
        }
      ]
    }
  ];

  list(): Restaurant[] {
    return this.restaurants;
  }

  /** Busca por id — usado na rota /app/restaurante/:id. */
  findById(id: string): Restaurant | undefined {
    return this.restaurants.find((r) => r.id === id);
  }
}

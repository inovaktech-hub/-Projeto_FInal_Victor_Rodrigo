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

import { Injectable, computed, signal } from '@angular/core';
import { AppUser } from '../models';

const STORAGE_KEY = 'juntoo.user';

/**
 * Sessão do usuário.
 * Nenhum perfil é assumido: só existe usuário depois de login ou cadastro.
 * Quando o back-end existir, os métodos passam a chamar a API — a
 * interface pública (currentUser / isLoggedIn) permanece igual.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly user = signal<AppUser | null>(this.restoreSession());

  readonly currentUser = this.user.asReadonly();
  readonly isLoggedIn = computed(() => this.user() !== null);

  /** Login de quem já tem conta. O nome é derivado do e-mail até a API responder. */
  login(email: string): void {
    const name = this.nameFromEmail(email);
    this.setUser({ name, email, initials: this.initialsOf(name) });
  }

  /** Cadastro: o nome informado é a fonte da verdade do perfil. */
  signUp(name: string, email: string): void {
    this.setUser({ name, email, initials: this.initialsOf(name) });
  }

  logout(): void {
    this.user.set(null);
    localStorage.removeItem(STORAGE_KEY);
  }

  private setUser(user: AppUser): void {
    this.user.set(user);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  }

  private restoreSession(): AppUser | null {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AppUser) : null;
  }

  /** "victor.ribeiro@email.com" → "Victor Ribeiro" */
  private nameFromEmail(email: string): string {
    return email
      .split('@')[0]
      .split(/[._-]/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');
  }

  private initialsOf(name: string): string {
    const parts = name.trim().split(/\s+/);
    const first = parts[0]?.charAt(0) ?? 'J';
    const last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : '';
    return (first + last).toUpperCase();
  }
}

/** Usuário autenticado (criado no cadastro ou recuperado no login). */
export interface AppUser {
  name: string;
  email: string;
  /** Iniciais geradas a partir do nome — evita avatar de terceiros por padrão. */
  initials: string;
}

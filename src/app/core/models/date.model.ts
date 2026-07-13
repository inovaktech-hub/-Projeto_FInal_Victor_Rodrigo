/** Encontro agendado exibido no painel lateral do dashboard. */
export interface UpcomingDate {
  avatar: string;
  name: string;
  dish: string;
  restaurant: string;
  date: string;
  type: 'Date às Cegas' | 'Encontro';
  online: boolean;
}

/** Match recente exibido no painel lateral do dashboard. */
export interface RecentMatch {
  name: string;
  img: string;
  dish: string;
  pct: number;
}

/** Item da navegação principal (sidebar / bottom nav). */
export interface NavItem {
  id: string;
  icon: string;
  label: string;
}

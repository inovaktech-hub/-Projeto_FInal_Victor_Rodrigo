/** Etapa da seção "Como Funciona". */
export interface HowItWorksStep {
  emoji: string;
  step: string;
  title: string;
  desc: string;
}

/** Valor institucional da seção "Missão & Valores". */
export interface CompanyValue {
  symbol: string;
  title: string;
  desc: string;
}

/** Depoimento de usuário da seção "Experiências Reais". */
export interface Review {
  name: string;
  avatar: string;
  text: string;
  stars: number;
  tag: string;
}

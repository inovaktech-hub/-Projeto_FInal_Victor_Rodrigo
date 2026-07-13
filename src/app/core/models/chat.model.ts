/** Mensagem de uma conversa. */
export interface ChatMessage {
  id: string;
  author: 'me' | 'them';
  text: string;
  time: string;
}

/**
 * Conversa com uma pessoa com quem você marcou um date.
 * A thread só existe depois que o encontro é agendado.
 */
export interface ChatThread {
  id: string;
  personName: string;
  personAvatar: string;
  restaurantId: string;
  restaurantName: string;
  dish: string;
  when: string;
  dateType: 'Date às Cegas' | 'Encontro';
  messages: ChatMessage[];
}

/** Pessoa compatível — candidata a um date. */
export interface MatchCandidate {
  id: string;
  name: string;
  avatar: string;
  favoriteDish: string;
  affinity: number;
}

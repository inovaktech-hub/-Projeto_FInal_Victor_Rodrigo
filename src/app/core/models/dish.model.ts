/** Slide do carrossel do hero da landing page. */
export interface CarouselSlide {
  image: string;
  dish: string;
  restaurant: string;
  match: number;
}

/** Card de prato exibido no deck de swipe do Descobrir. */
export interface SwipeCard {
  id: number;
  restaurantId: string;
  image: string;
  dish: string;
  restaurant: string;
  neighborhood: string;
  match: number;
  tags: string[];
  rating: number;
  price: string;
}

export type SwipeDirection = 'like' | 'pass';

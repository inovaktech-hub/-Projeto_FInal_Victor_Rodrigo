/** Item do cardápio de um restaurante parceiro. */
export interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
  match: number;
}

/** Restaurante parceiro do Juntô (perfil B2B). */
export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  neighborhood: string;
  cover: string;
  about: string;
  rating: number;
  reviewCount: number;
  priceRange: string;
  address: string;
  hours: string;
  tags: string[];
  topMatch: boolean;
  menu: MenuItem[];
}

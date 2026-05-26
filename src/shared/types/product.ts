/**
 * Tipos para el dominio de Productos.
 *
 * BUENA PRÁCTICA SENIOR:
 * Centralizar tipos en shared/types evita duplicación y errores.
 * Si el backend cambia, solo actualizas aquí.
 */

/** Categorías de café disponibles */
export type CoffeeCategory =
  | 'espresso'
  | 'latte'
  | 'cappuccino'
  | 'cold'
  | 'mocha'
  | 'americano';

/** Tamaños de bebida */
export type CoffeeSize = 'S' | 'M' | 'L';

/** Entidad principal del producto */
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: CoffeeCategory;
  rating: number;
  reviewCount: number;
  isPopular?: boolean;
  isFeatured?: boolean;
  /** Calorías aprox. */
  calories?: number;
}

/** Respuesta paginada (preparada para API real) */
export interface ProductsResponse {
  data: Product[];
  total: number;
  page: number;
}

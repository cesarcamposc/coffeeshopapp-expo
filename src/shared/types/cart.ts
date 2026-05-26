/**
 * Tipos para el dominio del Carrito.
 *
 * BUENA PRÁCTICA SENIOR:
 * CartItem extiende Product con campos adicionales del carrito.
 * No duplicamos los campos del producto.
 */

import type { Product, CoffeeSize } from './product';

/** Item dentro del carrito (producto + metadata del carrito) */
export interface CartItem {
  product: Product;
  quantity: number;
  size: CoffeeSize;
}

/** Estado completo del carrito */
export interface CartState {
  items: CartItem[];
  /** Total calculado en cents o decimales */
  total: number;
  /** Número total de items (suma de quantities) */
  itemCount: number;
}

/** Acciones del carrito */
export interface CartActions {
  addItem: (product: Product, size?: CoffeeSize) => void;
  removeItem: (productId: string, size: CoffeeSize) => void;
  updateQuantity: (productId: string, size: CoffeeSize, quantity: number) => void;
  clearCart: () => void;
}

/** Contexto completo del carrito */
export type CartContextType = CartState & CartActions;

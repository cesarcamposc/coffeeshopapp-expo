/**
 * CartContext — Estado Global del Carrito
 *
 * ────────────────────────────────────────────────────────────────
 * ARQUITECTURA SENIOR:
 *
 * Usamos Context API con useReducer (no useState) para manejar
 * lógica compleja de estado. Esta es la misma arquitectura que
 * usarías con Redux, pero sin la complejidad extra.
 *
 * ❌ ERROR JUNIOR:
 *   - Pasar el carrito como prop a través de 3+ componentes (prop drilling)
 *   - Guardar el carrito en el estado del componente Screen
 *   - Pasar los items como parámetros de navegación (¡muy común!)
 *
 * ✅ PATRÓN SENIOR:
 *   - Context en la raíz del árbol
 *   - useReducer para lógica predecible
 *   - Hook personalizado (useCart) para consumir el contexto
 *   - Tipos estrictos en TypeScript
 * ────────────────────────────────────────────────────────────────
 */

import React, {
  createContext,
  useContext,
  useReducer,
  useMemo,
  useCallback,
} from 'react';
import type { CartContextType, CartItem, CartState } from '@/shared/types';
import type { Product, CoffeeSize } from '@/shared/types';

// ─── Tipos del Reducer ──────────────────────────────────────────

type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; size: CoffeeSize } }
  | { type: 'REMOVE_ITEM'; payload: { productId: string; size: CoffeeSize } }
  | {
      type: 'UPDATE_QUANTITY';
      payload: { productId: string; size: CoffeeSize; quantity: number };
    }
  | { type: 'CLEAR_CART' };

// ─── Estado inicial ─────────────────────────────────────────────

const initialState: CartState = {
  items: [],
  total: 0,
  itemCount: 0,
};

// ─── Funciones puras auxiliares ─────────────────────────────────

/** Genera una clave única para identificar un item (producto + talla) */
function getItemKey(productId: string, size: CoffeeSize): string {
  return `${productId}_${size}`;
}

/** Recalcula el total y la cantidad total del carrito */
function calculateTotals(items: CartItem[]): Pick<CartState, 'total' | 'itemCount'> {
  return items.reduce(
    (acc, item) => ({
      total: acc.total + item.product.price * item.quantity,
      itemCount: acc.itemCount + item.quantity,
    }),
    { total: 0, itemCount: 0 }
  );
}

// ─── Reducer ────────────────────────────────────────────────────

/**
 * PATRÓN SENIOR: useReducer hace la lógica predecible y testeable.
 * Cada acción es pura: misma entrada → misma salida.
 */
function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, size } = action.payload;
      const key = getItemKey(product.id, size);

      // Busca si ya existe ese producto en ese tamaño
      const existingIndex = state.items.findIndex(
        (item) => getItemKey(item.product.id, item.size) === key
      );

      let newItems: CartItem[];

      if (existingIndex >= 0) {
        // Ya existe: incrementa cantidad
        newItems = state.items.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // No existe: agrega nuevo item
        newItems = [...state.items, { product, quantity: 1, size }];
      }

      const totals = calculateTotals(newItems);
      return { ...state, items: newItems, ...totals };
    }

    case 'REMOVE_ITEM': {
      const { productId, size } = action.payload;
      const key = getItemKey(productId, size);
      const newItems = state.items.filter(
        (item) => getItemKey(item.product.id, item.size) !== key
      );
      const totals = calculateTotals(newItems);
      return { ...state, items: newItems, ...totals };
    }

    case 'UPDATE_QUANTITY': {
      const { productId, size, quantity } = action.payload;

      // Si quantity <= 0, eliminar el item
      if (quantity <= 0) {
        return cartReducer(state, {
          type: 'REMOVE_ITEM',
          payload: { productId, size },
        });
      }

      const key = getItemKey(productId, size);
      const newItems = state.items.map((item) =>
        getItemKey(item.product.id, item.size) === key
          ? { ...item, quantity }
          : item
      );
      const totals = calculateTotals(newItems);
      return { ...state, items: newItems, ...totals };
    }

    case 'CLEAR_CART':
      return initialState;

    default:
      return state;
  }
}

// ─── Context ────────────────────────────────────────────────────

const CartContext = createContext<CartContextType | undefined>(undefined);

// ─── Provider ───────────────────────────────────────────────────

interface CartProviderProps {
  children: React.ReactNode;
}

/**
 * CartProvider debe envolver el árbol de componentes en _layout.tsx raíz.
 * De esta manera, CUALQUIER componente puede acceder al carrito sin prop drilling.
 */
export function CartProvider({ children }: CartProviderProps): React.JSX.Element {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // useCallback garantiza que las funciones no se recrean en cada render
  const addItem = useCallback(
    (product: Product, size: CoffeeSize = 'M') => {
      dispatch({ type: 'ADD_ITEM', payload: { product, size } });
    },
    []
  );

  const removeItem = useCallback(
    (productId: string, size: CoffeeSize) => {
      dispatch({ type: 'REMOVE_ITEM', payload: { productId, size } });
    },
    []
  );

  const updateQuantity = useCallback(
    (productId: string, size: CoffeeSize, quantity: number) => {
      dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, size, quantity } });
    },
    []
  );

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  // useMemo evita re-renders innecesarios cuando el valor no cambia
  const value = useMemo<CartContextType>(
    () => ({
      ...state,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    }),
    [state, addItem, removeItem, updateQuantity, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// ─── Hook personalizado ─────────────────────────────────────────

/**
 * useCart — Hook para consumir el contexto del carrito.
 *
 * PATRÓN SENIOR:
 * Siempre envuelve useContext en un hook personalizado.
 * 1. Añade validación (evita usar fuera del Provider)
 * 2. Un solo punto de importación para los consumidores
 * 3. Más fácil de refactorizar si cambias la implementación
 *
 * USO: const { items, addItem, total } = useCart();
 */
export function useCart(): CartContextType {
  const context = useContext(CartContext);

  if (context === undefined) {
    // Error en desarrollo: nunca llegarás aquí en producción si está bien configurado
    throw new Error(
      '❌ useCart debe usarse dentro de un <CartProvider>.\n' +
        'Asegúrate de que CartProvider envuelve tu árbol de componentes en _layout.tsx'
    );
  }

  return context;
}

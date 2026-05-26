/**
 * Sistema de Colores — CoffeeShop App
 *
 * BUENA PRÁCTICA SENIOR:
 * Todos los colores en un solo lugar. Nunca hardcodear colores en componentes.
 * Si el cliente cambia la paleta, solo editas este archivo.
 *
 * Paleta inspirada en Starbucks: marrones cálidos, beige suave, acentos dorados.
 */

export const Colors = {
  // ─── Marca Principal ───────────────────────────────────────
  /** Marrón café oscuro - color principal de la marca */
  primary: '#3C2415',
  /** Marrón café medio - variante clara del primario */
  primaryLight: '#6F4E37',
  /** Caramelo dorado - color de acento */
  accent: '#D4A574',
  /** Versión suave del acento para backgrounds */
  accentLight: '#F5E6D3',

  // ─── Fondos ────────────────────────────────────────────────
  /** Fondo general de la app - blanco cálido */
  background: '#FAF7F4',
  /** Fondo para cards y superficies elevadas */
  surface: '#FFFFFF',
  /** Fondo suave para elementos secundarios */
  surfaceSecondary: '#F2EDE8',

  // ─── Texto ─────────────────────────────────────────────────
  /** Texto principal - casi negro cálido */
  textPrimary: '#1A1008',
  /** Texto secundario - gris cálido */
  textSecondary: '#8A7B6E',
  /** Texto terciario / placeholders */
  textTertiary: '#BFB0A3',
  /** Texto sobre fondos oscuros */
  textInverse: '#FFFFFF',

  // ─── Bordes ────────────────────────────────────────────────
  border: '#E8DDD4',
  borderLight: '#F0EAE4',

  // ─── Estados ───────────────────────────────────────────────
  success: '#4CAF50',
  error: '#E53935',
  warning: '#FF9800',

  // ─── Tabs / Navegación ────────────────────────────────────
  tabActive: '#3C2415',
  tabInactive: '#BFB0A3',
  tabBackground: '#FFFFFF',

  // ─── Overlays / Sombras ───────────────────────────────────
  overlay: 'rgba(0, 0, 0, 0.4)',
  shadowColor: '#3C2415',
} as const;

/** Tipo derivado del objeto de colores */
export type ColorKey = keyof typeof Colors;

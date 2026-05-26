/**
 * Tokens de Tema — CoffeeShop App
 *
 * BUENA PRÁCTICA SENIOR:
 * Spacing, radios, sombras y tipografía en variables.
 * Consistencia visual garantizada sin esfuerzo.
 */

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 20,
  xl: 28,
  full: 999,
} as const;

export const FontSize = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 18,
  xl: 22,
  xxl: 28,
  display: 36,
} as const;

export const FontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semiBold: '600' as const,
  bold: '700' as const,
  extraBold: '800' as const,
};

export const Shadow = {
  /** Sombra suave para cards */
  card: {
    shadowColor: '#3C2415',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.10,
    shadowRadius: 12,
    elevation: 4,
  },
  /** Sombra media para elementos flotantes */
  medium: {
    shadowColor: '#3C2415',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  /** Sombra fuerte para modals/bottom sheets */
  strong: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 30,
    elevation: 16,
  },
} as const;

/** Alto del tab bar para cálculos de padding */
export const TAB_BAR_HEIGHT = 72;

/** Alto del header de navegación */
export const HEADER_HEIGHT = 60;

/**
 * Badge — Indicador numérico (ej: cantidad de items en el carrito)
 *
 * Uso típico: sobre el icono del tab de carrito.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, FontSize, FontWeight } from '@/constants';

interface BadgeProps {
  /** Número a mostrar */
  count: number;
  /** Tamaño del badge */
  size?: 'sm' | 'md';
}

export function Badge({ count, size = 'md' }: BadgeProps): React.JSX.Element | null {
  // No renderizar si no hay items
  if (count <= 0) return null;

  // Limita el número a 99+
  const displayCount = count > 99 ? '99+' : String(count);

  return (
    <View style={[styles.badge, styles[`size_${size}`]]}>
      <Text style={[styles.text, styles[`textSize_${size}`]]}>
        {displayCount}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: Colors.accent,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    // Borde blanco para separarlo del icono debajo
    borderWidth: 1.5,
    borderColor: Colors.surface,
  },
  size_sm: {
    minWidth: 16,
    height: 16,
    paddingHorizontal: 3,
  },
  size_md: {
    minWidth: 20,
    height: 20,
    paddingHorizontal: 4,
  },
  text: {
    color: Colors.textInverse,
    fontWeight: FontWeight.bold,
    lineHeight: undefined,
  },
  textSize_sm: { fontSize: 9 },
  textSize_md: { fontSize: FontSize.xs },
});

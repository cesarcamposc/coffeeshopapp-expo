/**
 * Button — Componente reutilizable de botón
 *
 * ────────────────────────────────────────────────────────────────
 * BUENA PRÁCTICA SENIOR:
 * Un solo componente Button con variantes (variant prop).
 *
 * ❌ ERROR JUNIOR: crear PrimaryButton, SecondaryButton, OutlineButton
 *    como componentes separados duplicando código.
 *
 * ✅ SENIOR: un componente, múltiples variantes via props.
 * ────────────────────────────────────────────────────────────────
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
  type TouchableOpacityProps,
} from 'react-native';
import { Colors, Spacing, BorderRadius, FontSize, FontWeight } from '@/constants';

// ─── Tipos ──────────────────────────────────────────────────────

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends Omit<TouchableOpacityProps, 'style'> {
  /** Texto del botón */
  label: string;
  /** Variante visual */
  variant?: ButtonVariant;
  /** Tamaño del botón */
  size?: ButtonSize;
  /** Estado de carga */
  isLoading?: boolean;
  /** Icono opcional a la izquierda */
  leftIcon?: React.ReactNode;
  /** Icono opcional a la derecha */
  rightIcon?: React.ReactNode;
  /** Ocupa todo el ancho disponible */
  fullWidth?: boolean;
  /** Custom styles */
  style?: any;
}

// ─── Componente ─────────────────────────────────────────────────

export function Button({
  label,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  fullWidth = true,
  disabled,
  style,
  ...touchableProps
}: ButtonProps): React.JSX.Element {
  const isDisabled = disabled || isLoading;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={isDisabled}
      style={[
        styles.base,
        styles[`variant_${variant}`],
        styles[`size_${size}`],
        fullWidth && styles.fullWidth,
        isDisabled && styles.disabled,
        style,
      ]}
      {...touchableProps}
    >
      {isLoading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' ? Colors.textInverse : Colors.primary}
        />
      ) : (
        <View style={styles.content}>
          {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
          <Text
            style={[
              styles.label,
              styles[`label_${variant}`],
              styles[`labelSize_${size}`],
            ]}
          >
            {label}
          </Text>
          {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
        </View>
      )}
    </TouchableOpacity>
  );
}

// ─── Estilos ─────────────────────────────────────────────────────

const styles = StyleSheet.create({
  base: {
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidth: {
    width: '100%',
  },
  disabled: {
    opacity: 0.5,
  },

  // ─── Variantes ──────────────────────────────────────────────
  variant_primary: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  variant_secondary: {
    backgroundColor: Colors.accent,
    borderColor: Colors.accent,
  },
  variant_outline: {
    backgroundColor: 'transparent',
    borderColor: Colors.primary,
  },
  variant_ghost: {
    backgroundColor: 'transparent',
    borderColor: 'transparent',
  },

  // ─── Tamaños ────────────────────────────────────────────────
  size_sm: {
    height: 40,
    paddingHorizontal: Spacing.md,
  },
  size_md: {
    height: 52,
    paddingHorizontal: Spacing.lg,
  },
  size_lg: {
    height: 60,
    paddingHorizontal: Spacing.xl,
  },

  // ─── Labels ─────────────────────────────────────────────────
  label: {
    fontWeight: FontWeight.semiBold,
    letterSpacing: 0.3,
  },
  label_primary: { color: Colors.textInverse },
  label_secondary: { color: Colors.textInverse },
  label_outline: { color: Colors.primary },
  label_ghost: { color: Colors.primary },

  labelSize_sm: { fontSize: FontSize.sm },
  labelSize_md: { fontSize: FontSize.md },
  labelSize_lg: { fontSize: FontSize.lg },

  // ─── Iconos ─────────────────────────────────────────────────
  iconLeft: { marginRight: Spacing.sm },
  iconRight: { marginLeft: Spacing.sm },
});

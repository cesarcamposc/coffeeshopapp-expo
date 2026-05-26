/**
 * ProfileOption — Fila de opción en la pantalla de perfil
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, FontWeight, BorderRadius } from '@/constants';

interface ProfileOptionProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  sublabel?: string;
  onPress?: () => void;
  /** Muestra el valor actual de la opción */
  value?: string;
  /** Color del icono */
  iconColor?: string;
  /** Color del fondo del icono */
  iconBgColor?: string;
  /** Muestra destructive (rojo) */
  isDestructive?: boolean;
}

export function ProfileOption({
  icon,
  label,
  sublabel,
  onPress,
  value,
  iconColor = Colors.primary,
  iconBgColor = Colors.accentLight,
  isDestructive = false,
}: ProfileOptionProps): React.JSX.Element {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={!onPress}
    >
      {/* Icono */}
      <View style={[styles.iconContainer, { backgroundColor: iconBgColor }]}>
        <Ionicons
          name={icon}
          size={20}
          color={isDestructive ? Colors.error : iconColor}
        />
      </View>

      {/* Texto */}
      <View style={styles.textContainer}>
        <Text
          style={[styles.label, isDestructive && styles.destructiveLabel]}
        >
          {label}
        </Text>
        {sublabel && <Text style={styles.sublabel}>{sublabel}</Text>}
      </View>

      {/* Valor o flecha */}
      <View style={styles.rightSide}>
        {value && <Text style={styles.value}>{value}</Text>}
        {onPress && (
          <Ionicons
            name="chevron-forward"
            size={18}
            color={Colors.textTertiary}
          />
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm + 2,
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    flex: 1,
  },
  label: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.medium,
    color: Colors.textPrimary,
  },
  destructiveLabel: {
    color: Colors.error,
  },
  sublabel: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  rightSide: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  value: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
});

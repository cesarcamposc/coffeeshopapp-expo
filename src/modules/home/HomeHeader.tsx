/**
 * HomeHeader — Cabecera de la pantalla principal
 *
 * Muestra saludo personalizado + avatar + barra de búsqueda.
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSize, FontWeight, BorderRadius } from '@/constants';

interface HomeHeaderProps {
  userName?: string;
  onNotificationPress?: () => void;
}

export function HomeHeader({
  userName = 'Coffee Lover',
  onNotificationPress,
}: HomeHeaderProps): React.JSX.Element {
  // Saludo dinámico según la hora del día
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? '☀️ Buenos días' : hour < 18 ? '☕ Buenas tardes' : '🌙 Buenas noches';

  return (
    <View style={styles.container}>
      {/* Fila superior: saludo + icono de notificaciones */}
      <View style={styles.topRow}>
        <View>
          <Text style={styles.greeting}>{greeting},</Text>
          <Text style={styles.userName}>{userName} 👋</Text>
        </View>

        <TouchableOpacity
          style={styles.notifButton}
          onPress={onNotificationPress}
          activeOpacity={0.8}
        >
          <Ionicons name="notifications-outline" size={22} color={Colors.primary} />
          {/* Indicador de notificaciones */}
          <View style={styles.notifDot} />
        </TouchableOpacity>
      </View>

      {/* Tagline */}
      <Text style={styles.tagline}>
        ¿Qué café te preparo hoy?
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.xs,
  },
  greeting: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    fontWeight: FontWeight.regular,
  },
  userName: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    marginTop: 2,
  },
  tagline: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    fontWeight: FontWeight.regular,
    marginTop: Spacing.xs,
  },
  notifButton: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.surfaceSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notifDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.accent,
    position: 'absolute',
    top: 8,
    right: 8,
    borderWidth: 1.5,
    borderColor: Colors.surfaceSecondary,
  },
});

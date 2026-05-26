/**
 * Profile Screen — (tabs)/profile.tsx
 *
 * ────────────────────────────────────────────────────────────────
 * PATRÓN SENIOR:
 * La pantalla de perfil muestra información del usuario y opciones
 * agrupadas en secciones. En producción estas secciones vendrían
 * de una configuración, no hardcodeadas.
 *
 * El avatar usa las iniciales del usuario como fallback elegante
 * en lugar de un placeholder genérico.
 * ────────────────────────────────────────────────────────────────
 */

import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Módulos
import { ProfileOption } from '@/modules/profile/ProfileOption';

// Context y constantes
import { useCart } from '@/context/CartContext';
import {
  Colors,
  Spacing,
  FontSize,
  FontWeight,
  BorderRadius,
  Shadow,
} from '@/constants';

// ─── Mock de usuario (en producción vendría de AuthContext) ──────
const USER = {
  name: 'Carlos Mendoza',
  email: 'carlos.mendoza@email.com',
  phone: '+51 999 123 456',
  memberSince: 'Enero 2024',
  loyaltyPoints: 1_240,
  initials: 'CM',
};

// ─── Componente ─────────────────────────────────────────────────

export default function ProfileScreen(): React.JSX.Element {
  const { itemCount } = useCart();

  const handleComingSoon = useCallback((feature: string) => {
    Alert.alert(
      `${feature}`,
      'Esta función estará disponible próximamente. ¡Gracias por tu paciencia!',
      [{ text: 'Entendido' }]
    );
  }, []);

  const handleLogout = useCallback(() => {
    Alert.alert(
      'Cerrar sesión',
      '¿Estás seguro de que quieres cerrar sesión?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Cerrar sesión',
          style: 'destructive',
          onPress: () => Alert.alert('Hasta pronto ☕'),
        },
      ]
    );
  }, []);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ── Header ─────────────────────────────────────── */}
        <View style={styles.header}>
          <Text style={styles.screenTitle}>Mi Perfil</Text>
        </View>

        {/* ── Tarjeta de Usuario ──────────────────────────── */}
        <UserCard user={USER} cartCount={itemCount} />

        {/* ── Tarjeta de Lealtad ──────────────────────────── */}
        <LoyaltyCard points={USER.loyaltyPoints} />

        {/* ── Sección: Mi Cuenta ──────────────────────────── */}
        <OptionsSection title="Mi Cuenta">
          <ProfileOption
            icon="person-outline"
            label="Información personal"
            sublabel={USER.email}
            onPress={() => handleComingSoon('Información personal')}
            iconColor="#6F4E37"
            iconBgColor="#F5E6D3"
          />
          <Divider />
          <ProfileOption
            icon="location-outline"
            label="Mis direcciones"
            sublabel="Agrega tu dirección de envío"
            onPress={() => handleComingSoon('Mis direcciones')}
            iconColor="#4CAF50"
            iconBgColor="#E8F5E9"
          />
          <Divider />
          <ProfileOption
            icon="card-outline"
            label="Métodos de pago"
            sublabel="Agrega una tarjeta"
            onPress={() => handleComingSoon('Métodos de pago')}
            iconColor="#2196F3"
            iconBgColor="#E3F2FD"
          />
          <Divider />
          <ProfileOption
            icon="receipt-outline"
            label="Historial de pedidos"
            onPress={() => handleComingSoon('Historial de pedidos')}
            iconColor="#9C27B0"
            iconBgColor="#F3E5F5"
          />
        </OptionsSection>

        {/* ── Sección: Preferencias ───────────────────────── */}
        <OptionsSection title="Preferencias">
          <ProfileOption
            icon="notifications-outline"
            label="Notificaciones"
            value="Activas"
            onPress={() => handleComingSoon('Notificaciones')}
            iconColor="#FF9800"
            iconBgColor="#FFF3E0"
          />
          <Divider />
          <ProfileOption
            icon="moon-outline"
            label="Modo oscuro"
            value="Auto"
            onPress={() => handleComingSoon('Modo oscuro')}
            iconColor="#607D8B"
            iconBgColor="#ECEFF1"
          />
          <Divider />
          <ProfileOption
            icon="language-outline"
            label="Idioma"
            value="Español"
            onPress={() => handleComingSoon('Idioma')}
            iconColor="#00BCD4"
            iconBgColor="#E0F7FA"
          />
        </OptionsSection>

        {/* ── Sección: Soporte ────────────────────────────── */}
        <OptionsSection title="Soporte">
          <ProfileOption
            icon="help-circle-outline"
            label="Centro de ayuda"
            onPress={() => handleComingSoon('Centro de ayuda')}
            iconColor="#8BC34A"
            iconBgColor="#F1F8E9"
          />
          <Divider />
          <ProfileOption
            icon="star-outline"
            label="Calificar la app"
            onPress={() => handleComingSoon('Calificación')}
            iconColor="#FFC107"
            iconBgColor="#FFFDE7"
          />
          <Divider />
          <ProfileOption
            icon="information-circle-outline"
            label="Versión de la app"
            value="1.0.0"
            iconColor="#9E9E9E"
            iconBgColor="#F5F5F5"
          />
        </OptionsSection>

        {/* ── Cerrar sesión ───────────────────────────────── */}
        <OptionsSection title="">
          <ProfileOption
            icon="log-out-outline"
            label="Cerrar sesión"
            onPress={handleLogout}
            isDestructive
            iconColor={Colors.error}
            iconBgColor="#FFEBEE"
          />
        </OptionsSection>

        {/* ── Footer ─────────────────────────────────────── */}
        <Text style={styles.footer}>
          ☕ CoffeeShop App · Miembro desde {USER.memberSince}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Sub-componentes ─────────────────────────────────────────────

/** Tarjeta principal del usuario */
function UserCard({
  user,
  cartCount,
}: {
  user: typeof USER;
  cartCount: number;
}): React.JSX.Element {
  return (
    <View style={styles.userCard}>
      {/* Avatar con iniciales */}
      <View style={styles.avatar}>
        <Text style={styles.avatarInitials}>{user.initials}</Text>
      </View>

      {/* Info */}
      <View style={styles.userInfo}>
        <Text style={styles.userName}>{user.name}</Text>
        <Text style={styles.userEmail}>{user.email}</Text>
        <Text style={styles.userPhone}>{user.phone}</Text>
      </View>

      {/* Estadísticas rápidas */}
      <View style={styles.statsRow}>
        <StatItem value={String(cartCount)} label="En carrito" />
        <View style={styles.statsDivider} />
        <StatItem value="24" label="Pedidos" />
        <View style={styles.statsDivider} />
        <StatItem value="4.9★" label="Rating" />
      </View>
    </View>
  );
}

function StatItem({
  value,
  label,
}: {
  value: string;
  label: string;
}): React.JSX.Element {
  return (
    <View style={styles.statItem}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

/** Tarjeta de puntos de lealtad */
function LoyaltyCard({ points }: { points: number }): React.JSX.Element {
  const progress = Math.min((points % 2000) / 2000, 1);
  const remaining = 2000 - (points % 2000);

  return (
    <View style={styles.loyaltyCard}>
      {/* Header */}
      <View style={styles.loyaltyHeader}>
        <View>
          <Text style={styles.loyaltyTitle}>☕ CoffeePoints</Text>
          <Text style={styles.loyaltySubtitle}>
            Te faltan {remaining} pts para tu próxima recompensa
          </Text>
        </View>
        <View style={styles.loyaltyBadge}>
          <Text style={styles.loyaltyBadgeText}>Gold</Text>
        </View>
      </View>

      {/* Puntos */}
      <Text style={styles.loyaltyPoints}>
        {points.toLocaleString()} <Text style={styles.loyaltyPtsLabel}>pts</Text>
      </Text>

      {/* Barra de progreso */}
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
      </View>
    </View>
  );
}

/** Sección de opciones agrupadas */
function OptionsSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <View style={styles.section}>
      {title !== '' && <Text style={styles.sectionTitle}>{title}</Text>}
      <View style={styles.sectionCard}>{children}</View>
    </View>
  );
}

/** Divisor entre opciones */
function Divider(): React.JSX.Element {
  return <View style={styles.divider} />;
}

// ─── Estilos ─────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  screenTitle: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
  },

  // ─── User Card ─────────────────────────────────────────────
  userCard: {
    backgroundColor: Colors.primary,
    marginHorizontal: Spacing.md,
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    ...Shadow.medium,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  avatarInitials: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.textInverse,
  },
  userInfo: {
    marginBottom: Spacing.md,
  },
  userName: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.textInverse,
    marginBottom: 2,
  },
  userEmail: {
    fontSize: FontSize.sm,
    color: 'rgba(255,255,255,0.75)',
    marginBottom: 1,
  },
  userPhone: {
    fontSize: FontSize.sm,
    color: 'rgba(255,255,255,0.6)',
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.sm,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.textInverse,
  },
  statLabel: {
    fontSize: FontSize.xs,
    color: 'rgba(255,255,255,0.65)',
    marginTop: 1,
  },
  statsDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },

  // ─── Loyalty Card ──────────────────────────────────────────
  loyaltyCard: {
    backgroundColor: Colors.surface,
    marginHorizontal: Spacing.md,
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    ...Shadow.card,
  },
  loyaltyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
  },
  loyaltyTitle: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
  },
  loyaltySubtitle: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  loyaltyBadge: {
    backgroundColor: Colors.accent,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
  },
  loyaltyBadgeText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold,
    color: Colors.textInverse,
  },
  loyaltyPoints: {
    fontSize: FontSize.display,
    fontWeight: FontWeight.extraBold,
    color: Colors.primary,
    marginBottom: Spacing.sm,
  },
  loyaltyPtsLabel: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.regular,
    color: Colors.textSecondary,
  },
  progressBar: {
    height: 6,
    backgroundColor: Colors.surfaceSecondary,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.accent,
    borderRadius: 3,
  },

  // ─── Sections ──────────────────────────────────────────────
  section: {
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semiBold,
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: Spacing.sm,
    marginLeft: Spacing.xs,
  },
  sectionCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    ...Shadow.card,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.borderLight,
    marginLeft: 56 + Spacing.md,
  },

  // ─── Footer ────────────────────────────────────────────────
  footer: {
    textAlign: 'center',
    fontSize: FontSize.xs,
    color: Colors.textTertiary,
    paddingVertical: Spacing.lg,
  },
});

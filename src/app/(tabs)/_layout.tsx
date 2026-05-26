/**
 * Tabs Layout — (tabs)/_layout.tsx
 *
 * ────────────────────────────────────────────────────────────────
 * ARQUITECTURA SENIOR — Expo Router con Bottom Tabs:
 *
 * El grupo (tabs) en Expo Router crea un Bottom Tab Navigator.
 * La convención de carpeta con paréntesis (tabs) es un "route group":
 * - No afecta la URL/ruta visible
 * - Agrupa pantallas bajo el mismo layout de tabs
 *
 * ❌ ERROR JUNIOR: Crear tabs sin tipado, sin badge, con colores hardcodeados
 * ✅ SENIOR:
 *   - Badge dinámico desde el Context del carrito
 *   - Iconos tipados con @expo/vector-icons
 *   - Estilos centralizados
 *   - Tab bar personalizado para look premium
 * ────────────────────────────────────────────────────────────────
 */

import React from 'react';
import { Tabs } from 'expo-router';
import { View, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '@/context/CartContext';
import { Badge } from '@/shared/components/Badge';
import { Colors, Spacing, Shadow, FontSize, FontWeight } from '@/constants';

// ─── Tipos internos ─────────────────────────────────────────────

type TabIconName =
  | 'home'
  | 'cart'
  | 'person';

interface TabIconProps {
  name: TabIconName;
  focused: boolean;
  cartCount?: number;
}

// ─── Componente de icono con badge ───────────────────────────────

function TabIcon({ name, focused, cartCount }: TabIconProps): React.JSX.Element {
  // Mapa de iconos: focused → icono sólido, unfocused → outline
  const iconMap: Record<TabIconName, { focused: keyof typeof Ionicons.glyphMap; unfocused: keyof typeof Ionicons.glyphMap }> = {
    home: { focused: 'home', unfocused: 'home-outline' },
    cart: { focused: 'bag', unfocused: 'bag-outline' },
    person: { focused: 'person', unfocused: 'person-outline' },
  };

  const iconName = focused ? iconMap[name].focused : iconMap[name].unfocused;
  const color = focused ? Colors.tabActive : Colors.tabInactive;

  return (
    <View style={styles.iconWrapper}>
      <Ionicons name={iconName} size={24} color={color} />
      {/* Badge del carrito — solo en el tab "cart" */}
      {name === 'cart' && cartCount !== undefined && cartCount > 0 && (
        <View style={styles.badgeContainer}>
          <Badge count={cartCount} size="sm" />
        </View>
      )}
      {/* Indicador activo debajo del icono */}
      {focused && <View style={styles.activeIndicator} />}
    </View>
  );
}

// ─── Layout principal ────────────────────────────────────────────

export default function TabsLayout(): React.JSX.Element {
  /**
   * PATRÓN CLAVE:
   * Accedemos al carrito aquí para el badge del tab.
   * El CartProvider está en el _layout.tsx raíz, por eso funciona aquí.
   *
   * ❌ ERROR COMÚN: intentar acceder al context fuera del Provider
   */
  const { itemCount } = useCart();

  return (
    <Tabs
      screenOptions={{
        // ─── Ocultar el header de los tabs (cada pantalla maneja el suyo)
        headerShown: false,

        // ─── Estilos del Tab Bar
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: Colors.tabActive,
        tabBarInactiveTintColor: Colors.tabInactive,

        // ─── Tipografía del label
        tabBarLabelStyle: styles.tabLabel,

        // ─── Posición del label
        tabBarItemStyle: styles.tabItem,
      }}
    >
      {/* ── Tab 1: Home ──────────────────────────────────── */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inicio',
          tabBarIcon: ({ focused }) => (
            <TabIcon name="home" focused={focused} />
          ),
        }}
      />

      {/* ── Tab 2: Cart ──────────────────────────────────── */}
      <Tabs.Screen
        name="cart"
        options={{
          title: 'Carrito',
          tabBarIcon: ({ focused }) => (
            <TabIcon name="cart" focused={focused} cartCount={itemCount} />
          ),
        }}
      />

      {/* ── Tab 3: Profile ───────────────────────────────── */}
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ focused }) => (
            <TabIcon name="person" focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}

// ─── Estilos del Tab Bar ─────────────────────────────────────────

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.tabBackground,
    borderTopWidth: 0,
    // Sombra hacia arriba
    ...Shadow.medium,
    shadowOffset: { width: 0, height: -4 },
    height: Platform.OS === 'ios' ? 88 : 68,
    paddingBottom: Platform.OS === 'ios' ? 24 : 8,
    paddingTop: Spacing.sm,
  },
  tabItem: {
    paddingTop: Spacing.xs,
  },
  tabLabel: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.medium,
    marginTop: 2,
  },

  // ─── Icono wrapper ─────────────────────────────────────────
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    width: 40,
    height: 32,
  },
  badgeContainer: {
    position: 'absolute',
    top: -4,
    right: -2,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: -6,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.accent,
  },
});

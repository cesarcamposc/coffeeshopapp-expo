/**
 * Cart Screen — (tabs)/cart.tsx
 *
 * ────────────────────────────────────────────────────────────────
 * PATRÓN SENIOR:
 *
 * La pantalla del carrito NO recibe props de navegación.
 * Lee directamente del CartContext.
 *
 * ❌ ERROR MUY COMÚN EN JUNIORS:
 *   - Pasar el array de items como parámetro de ruta
 *   - Serializar a JSON y pasar como string (¡terrible!)
 *   - Duplicar el estado del carrito en la pantalla
 *
 * ✅ PATRÓN CORRECTO:
 *   - Estado centralizado en Context
 *   - La pantalla solo "lee" y "despacha acciones"
 * ────────────────────────────────────────────────────────────────
 */

import React, { useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// Context
import { useCart } from '@/context/CartContext';

// Módulos
import { CartItem as CartItemComponent } from '@/modules/cart/CartItem';
import { CartSummary } from '@/modules/cart/CartSummary';

// Componentes compartidos
import { Button } from '@/shared/components/Button';

// Tipos y constantes
import type { CartItem } from '@/shared/types';
import { Colors, Spacing, FontSize, FontWeight, BorderRadius } from '@/constants';

// ─── Componente ─────────────────────────────────────────────────

export default function CartScreen(): React.JSX.Element {
  const { items, total, itemCount, removeItem, updateQuantity, clearCart } =
    useCart();

  // ─── Handlers ────────────────────────────────────────────────

  const handleIncrease = useCallback(
    (item: CartItem) => {
      updateQuantity(item.product.id, item.size, item.quantity + 1);
    },
    [updateQuantity]
  );

  const handleDecrease = useCallback(
    (item: CartItem) => {
      updateQuantity(item.product.id, item.size, item.quantity - 1);
    },
    [updateQuantity]
  );

  const handleRemove = useCallback(
    (item: CartItem) => {
      removeItem(item.product.id, item.size);
    },
    [removeItem]
  );

  const handleClearCart = useCallback(() => {
    Alert.alert(
      'Vaciar carrito',
      '¿Estás seguro de que quieres eliminar todos los productos?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Vaciar',
          style: 'destructive',
          onPress: clearCart,
        },
      ]
    );
  }, [clearCart]);

  const handleCheckout = useCallback(() => {
    Alert.alert(
      '¡Pedido confirmado! ☕',
      `Tu pedido por $${(total + 1.5).toFixed(2)} está siendo preparado.`,
      [
        {
          text: '¡Perfecto!',
          onPress: () => {
            clearCart();
            router.push('/');
          },
        },
      ]
    );
  }, [total, clearCart]);

  // ─── Empty State ─────────────────────────────────────────────
  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <ScreenHeader title="Mi Carrito" />
        <EmptyCart />
      </SafeAreaView>
    );
  }

  // ─── Render ──────────────────────────────────────────────────
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader
        title="Mi Carrito"
        rightAction={
          <Text style={styles.clearBtn} onPress={handleClearCart}>
            Vaciar
          </Text>
        }
      />

      <FlatList
        data={items}
        /**
         * PATRÓN SENIOR: keyExtractor usa un key único por item.
         * Combinamos id + size porque el mismo producto puede estar
         * en tallas diferentes.
         */
        keyExtractor={(item) => `${item.product.id}_${item.size}`}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <CartItemComponent
            item={item}
            onIncrease={() => handleIncrease(item)}
            onDecrease={() => handleDecrease(item)}
            onRemove={() => handleRemove(item)}
          />
        )}
        ListFooterComponent={
          <View style={styles.footer}>
            <CartSummary itemCount={itemCount} subtotal={total} />

            <View style={styles.checkoutContainer}>
              <Button
                label={`Confirmar Pedido · $${(total + 1.5).toFixed(2)}`}
                variant="primary"
                size="lg"
                onPress={handleCheckout}
              />
            </View>
          </View>
        }
      />
    </SafeAreaView>
  );
}

// ─── Sub-componentes ─────────────────────────────────────────────

function ScreenHeader({
  title,
  rightAction,
}: {
  title: string;
  rightAction?: React.ReactNode;
}): React.JSX.Element {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>{title}</Text>
      {rightAction}
    </View>
  );
}

function EmptyCart(): React.JSX.Element {
  return (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyIconBg}>
        <Ionicons name="bag-outline" size={48} color={Colors.textSecondary} />
      </View>
      <Text style={styles.emptyTitle}>Tu carrito está vacío</Text>
      <Text style={styles.emptySubtitle}>
        Agrega tus bebidas favoritas desde el menú para comenzar tu pedido.
      </Text>
      <Button
        label="Ver el Menú"
        variant="primary"
        size="md"
        fullWidth={false}
        onPress={() => router.push('/')}
        style={{ marginTop: Spacing.lg, paddingHorizontal: Spacing.xl }}
      />
    </View>
  );
}

// ─── Estilos ─────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    paddingTop: Spacing.lg,
  },
  headerTitle: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
  },
  clearBtn: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    color: Colors.error,
  },
  listContent: {
    paddingHorizontal: Spacing.md,
    paddingBottom: 120,
  },
  footer: {
    gap: Spacing.md,
    marginTop: Spacing.sm,
  },
  checkoutContainer: {
    marginTop: Spacing.xs,
  },

  // ─── Empty State ────────────────────────────────────────────
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
  },
  emptyIconBg: {
    width: 100,
    height: 100,
    borderRadius: BorderRadius.xl,
    backgroundColor: Colors.surfaceSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  emptyTitle: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  emptySubtitle: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
});

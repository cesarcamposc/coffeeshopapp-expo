/**
 * ProductCard — Card reutilizable de producto
 *
 * ────────────────────────────────────────────────────────────────
 * BUENA PRÁCTICA SENIOR:
 * Este componente es "puro" en términos de UI:
 * - Recibe datos via props (no accede al contexto directamente)
 * - Notifica eventos via callbacks (onPress, onAddToCart)
 * - No tiene side effects
 *
 * Esto lo hace:
 * ✅ Reutilizable en diferentes contextos
 * ✅ Fácil de testear
 * ✅ Predecible
 * ────────────────────────────────────────────────────────────────
 */

import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, FontSize, FontWeight, Shadow } from '@/constants';
import type { Product } from '@/shared/types';

// ─── Constantes ─────────────────────────────────────────────────
const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = (SCREEN_WIDTH - Spacing.md * 2 - Spacing.sm) / 2;
const IMAGE_HEIGHT = CARD_WIDTH * 1.1;

// ─── Tipos ──────────────────────────────────────────────────────
interface ProductCardProps {
  product: Product;
  /** Callback cuando se presiona la card (navegar a detalle) */
  onPress: (product: Product) => void;
  /** Callback cuando se presiona "agregar al carrito" */
  onAddToCart: (product: Product) => void;
  /** Estilo de layout: grid (2 columnas) | list (1 columna) */
  layout?: 'grid' | 'list';
}

// ─── Componente ─────────────────────────────────────────────────

export function ProductCard({
  product,
  onPress,
  onAddToCart,
  layout = 'grid',
}: ProductCardProps): React.JSX.Element {
  // useCallback evita recrear la función en cada render
  const handlePress = useCallback(() => onPress(product), [onPress, product]);
  const handleAddToCart = useCallback(
    () => onAddToCart(product),
    [onAddToCart, product]
  );

  if (layout === 'list') {
    return <ProductCardList product={product} onPress={handlePress} onAddToCart={handleAddToCart} />;
  }

  return (
    <TouchableOpacity
      style={styles.gridCard}
      onPress={handlePress}
      activeOpacity={0.92}
    >
      {/* Imagen del producto */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: product.image }}
          style={[styles.image, { backgroundColor: Colors.surfaceSecondary }]}
          contentFit="cover"
          transition={300}
        />
        {/* Badge "Popular" */}
        {product.isPopular && (
          <View style={styles.popularBadge}>
            <Text style={styles.popularText}>⭐ Popular</Text>
          </View>
        )}
      </View>

      {/* Información del producto */}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {product.name}
        </Text>

        {/* Rating */}
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={12} color={Colors.accent} />
          <Text style={styles.rating}>{product.rating}</Text>
          <Text style={styles.reviewCount}>({product.reviewCount})</Text>
        </View>

        {/* Precio + Botón agregar */}
        <View style={styles.footer}>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>

          <TouchableOpacity
            style={styles.addButton}
            onPress={handleAddToCart}
            activeOpacity={0.8}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons name="add" size={18} color={Colors.textInverse} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

// ─── Variante List ───────────────────────────────────────────────

function ProductCardList({
  product,
  onPress,
  onAddToCart,
}: {
  product: Product;
  onPress: () => void;
  onAddToCart: () => void;
}): React.JSX.Element {
  return (
    <TouchableOpacity
      style={styles.listCard}
      onPress={onPress}
      activeOpacity={0.92}
    >
      <Image
        source={{ uri: product.image }}
        style={[styles.listImage, { backgroundColor: Colors.surfaceSecondary }]}
        contentFit="cover"
        transition={300}
      />
      <View style={styles.listInfo}>
        <Text style={styles.name} numberOfLines={1}>
          {product.name}
        </Text>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={12} color={Colors.accent} />
          <Text style={styles.rating}>{product.rating}</Text>
        </View>
        <Text style={styles.listDescription} numberOfLines={2}>
          {product.description}
        </Text>
        <View style={styles.footer}>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          <TouchableOpacity style={styles.addButton} onPress={onAddToCart} activeOpacity={0.8}>
            <Ionicons name="add" size={18} color={Colors.textInverse} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

// ─── Estilos ─────────────────────────────────────────────────────

const styles = StyleSheet.create({
  // ─── Grid Card ──────────────────────────────────────────────
  gridCard: {
    width: CARD_WIDTH,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    marginBottom: Spacing.sm,
    ...Shadow.card,
  },
  imageContainer: {
    width: '100%',
    height: IMAGE_HEIGHT,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  popularBadge: {
    position: 'absolute',
    top: Spacing.sm,
    left: Spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
  },
  popularText: {
    fontSize: 9,
    fontWeight: FontWeight.semiBold,
    color: Colors.textPrimary,
  },
  info: {
    padding: Spacing.sm,
    paddingTop: Spacing.xs,
    gap: 3,
  },
  name: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semiBold,
    color: Colors.textPrimary,
    marginBottom: 1,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  rating: {
    fontSize: 11,
    fontWeight: FontWeight.medium,
    color: Colors.textPrimary,
  },
  reviewCount: {
    fontSize: 10,
    color: Colors.textSecondary,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.xs,
  },
  price: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.primaryLight,
  },
  addButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ─── List Card ───────────────────────────────────────────────
  listCard: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    marginBottom: Spacing.sm,
    ...Shadow.card,
  },
  listImage: {
    width: 110,
    height: 110,
  },
  listInfo: {
    flex: 1,
    padding: Spacing.sm,
    justifyContent: 'space-between',
  },
  listDescription: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
});

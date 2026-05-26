/**
 * Product Detail Screen — product/[id].tsx
 *
 * ────────────────────────────────────────────────────────────────
 * CONCEPTOS SENIOR CLAVE en esta pantalla:
 *
 * 1. DYNAMIC ROUTE: El archivo [id].tsx crea una ruta dinámica.
 *    /product/1 → id = "1"
 *    /product/6 → id = "6"
 *
 * 2. useLocalSearchParams(): Hook de Expo Router para leer params.
 *    EQUIVALENTE a useRoute().params en React Navigation clásico.
 *
 * 3. DATOS VIA CAPA DE DATOS, NO PARAMS:
 *    Recibimos solo `id`, buscamos el producto en data/products.ts.
 *    ❌ NO: params: { name, price, image, description, ... }
 *    ✅ SÍ: params: { id } → getProductById(id)
 *
 * 4. MANEJO DE ERRORES: Qué hacer si el id no existe.
 *    Un senior siempre contempla los edge cases.
 *
 * 5. ESTADO LOCAL: El selector de tamaño es local a esta pantalla.
 *    No necesita ir al contexto global — es temporal.
 * ────────────────────────────────────────────────────────────────
 */

import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, router } from 'expo-router';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';

// Capa de datos — obtenemos el producto por ID
import { getProductById } from '@/data/products';

// Context y componentes
import { useCart } from '@/context/CartContext';
import { Button } from '@/shared/components/Button';

// Constantes y tipos
import {
  Colors,
  Spacing,
  BorderRadius,
  FontSize,
  FontWeight,
  Shadow,
} from '@/constants';
import type { CoffeeSize } from '@/shared/types';

// ─── Constantes ─────────────────────────────────────────────────
const { width: SCREEN_WIDTH } = Dimensions.get('window');
const IMAGE_HEIGHT = SCREEN_WIDTH * 0.85;

const SIZES: Array<{ id: CoffeeSize; label: string; extra: number }> = [
  { id: 'S', label: 'Pequeño', extra: 0 },
  { id: 'M', label: 'Mediano', extra: 0.5 },
  { id: 'L', label: 'Grande', extra: 1.0 },
];

// ─── Componente ─────────────────────────────────────────────────

export default function ProductDetailScreen(): React.JSX.Element {
  /**
   * useLocalSearchParams() — Hook de Expo Router
   *
   * Lee los parámetros de la URL actual.
   * Para la ruta /product/[id].tsx con URL /product/3:
   * → { id: "3" }
   *
   * NOTA: Los params siempre son strings en Expo Router.
   * Si necesitas un número, conviértelo: Number(id)
   */
  const { id } = useLocalSearchParams<{ id: string }>();

  // ─── Obtener producto de la capa de datos ─────────────────
  /**
   * PATRÓN SENIOR:
   * No usamos un useEffect + setState para "cargar" datos locales.
   * Los datos síncronos se obtienen directamente en el render.
   * useEffect es para side effects ASÍNCRONOS (fetch, subscriptions).
   */
  const product = getProductById(id);

  // ─── Estado local (solo de esta pantalla) ────────────────
  const [selectedSize, setSelectedSize] = useState<CoffeeSize>('M');
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  // ─── Context ─────────────────────────────────────────────
  const { addItem } = useCart();

  // ─── Edge case: producto no encontrado ───────────────────
  /**
   * MANEJO DE ERRORES SENIOR:
   * Siempre contemplar que el ID podría ser inválido
   * (URL manipulada, deep link roto, datos desactualizados).
   */
  if (!product) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <BackButton />
        <View style={styles.errorContainer}>
          <Text style={styles.errorEmoji}>☕</Text>
          <Text style={styles.errorTitle}>Bebida no encontrada</Text>
          <Text style={styles.errorSubtitle}>
            Esta bebida ya no está disponible en nuestro menú.
          </Text>
          <Button
            label="Volver al Menú"
            variant="primary"
            size="md"
            fullWidth={false}
            onPress={() => router.back()}
          />
        </View>
      </SafeAreaView>
    );
  }

  // ─── Precio con talla seleccionada ───────────────────────
  const sizeExtra = SIZES.find((s) => s.id === selectedSize)?.extra ?? 0;
  const finalPrice = (product.price + sizeExtra) * quantity;

  // ─── Handlers ────────────────────────────────────────────

  const handleAddToCart = useCallback(() => {
    for (let i = 0; i < quantity; i++) {
      addItem(product, selectedSize);
    }

    // Feedback visual momentáneo
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);

    Alert.alert(
      '¡Agregado al carrito! ☕',
      `${quantity}x ${product.name} (${selectedSize}) por $${finalPrice.toFixed(2)}`,
      [
        { text: 'Seguir comprando', style: 'cancel' },
        {
          text: 'Ver carrito',
          onPress: () => router.push('/(tabs)/cart'),
        },
      ]
    );
  }, [addItem, product, selectedSize, quantity, finalPrice]);

  const handleSizeSelect = useCallback((size: CoffeeSize) => {
    setSelectedSize(size);
  }, []);

  const handleIncreaseQty = useCallback(() => {
    setQuantity((q) => Math.min(q + 1, 10));
  }, []);

  const handleDecreaseQty = useCallback(() => {
    setQuantity((q) => Math.max(q - 1, 1));
  }, []);

  // ─── Render ──────────────────────────────────────────────

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces={true}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ── Imagen con header flotante ──────────────────── */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: product.image }}
            style={[styles.image, { backgroundColor: Colors.surfaceSecondary }]}
            contentFit="cover"
            transition={300}
          />

          {/* Gradiente simulado con overlay */}
          <View style={styles.imageOverlay} />

          {/* Header flotante sobre la imagen */}
          <View style={styles.floatingHeader}>
            <BackButton />
            <TouchableOpacity style={styles.shareBtn} activeOpacity={0.8}>
              <Ionicons name="share-outline" size={22} color={Colors.textPrimary} />
            </TouchableOpacity>
          </View>

          {/* Badge de categoría sobre la imagen */}
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryBadgeText}>
              {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
            </Text>
          </View>
        </View>

        {/* ── Contenido principal ─────────────────────────── */}
        <View style={styles.content}>

          {/* Rating */}
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={16} color={Colors.accent} />
            <Text style={styles.rating}>{product.rating}</Text>
            <Text style={styles.reviewCount}>({product.reviewCount} reseñas)</Text>
            {product.isPopular && (
              <View style={styles.popularChip}>
                <Text style={styles.popularChipText}>🔥 Popular</Text>
              </View>
            )}
          </View>

          {/* Nombre */}
          <Text style={styles.productName}>{product.name}</Text>

          {/* Info rápida */}
          <View style={styles.quickInfo}>
            {product.calories && (
              <QuickInfoChip icon="flame-outline" label={`${product.calories} kcal`} />
            )}
            <QuickInfoChip icon="time-outline" label="5 min" />
            <QuickInfoChip icon="leaf-outline" label="Arábica" />
          </View>

          {/* Descripción */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Descripción</Text>
            <Text style={styles.description}>{product.description}</Text>
          </View>

          {/* Selector de tamaño */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Tamaño</Text>
            <View style={styles.sizesRow}>
              {SIZES.map((size) => (
                <SizeChip
                  key={size.id}
                  size={size}
                  isSelected={selectedSize === size.id}
                  basePrice={product.price}
                  onSelect={handleSizeSelect}
                />
              ))}
            </View>
          </View>

          {/* Selector de cantidad */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Cantidad</Text>
            <View style={styles.quantityRow}>
              <TouchableOpacity
                style={[
                  styles.qtyBtn,
                  quantity <= 1 && styles.qtyBtnDisabled,
                ]}
                onPress={handleDecreaseQty}
                activeOpacity={0.8}
              >
                <Ionicons
                  name="remove"
                  size={20}
                  color={quantity <= 1 ? Colors.textTertiary : Colors.primary}
                />
              </TouchableOpacity>

              <Text style={styles.quantityText}>{quantity}</Text>

              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={handleIncreaseQty}
                activeOpacity={0.8}
              >
                <Ionicons name="add" size={20} color={Colors.primary} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* ── Footer fijo: precio + botón ─────────────────── */}
      <View style={styles.footer}>
        <View style={styles.priceContainer}>
          <Text style={styles.priceLabel}>Total</Text>
          <Text style={styles.priceValue}>${finalPrice.toFixed(2)}</Text>
        </View>

        <View style={styles.addBtnContainer}>
          <Button
            label={isAdded ? '✓ ¡Agregado!' : 'Agregar al Carrito'}
            variant={isAdded ? 'secondary' : 'primary'}
            size="lg"
            fullWidth={false}
            onPress={handleAddToCart}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

// ─── Sub-componentes ─────────────────────────────────────────────

function BackButton(): React.JSX.Element {
  return (
    <TouchableOpacity
      style={styles.backBtn}
      onPress={() => router.back()}
      activeOpacity={0.8}
    >
      <Ionicons name="arrow-back" size={22} color={Colors.textPrimary} />
    </TouchableOpacity>
  );
}

function QuickInfoChip({
  icon,
  label,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
}): React.JSX.Element {
  return (
    <View style={styles.quickChip}>
      <Ionicons name={icon} size={14} color={Colors.primaryLight} />
      <Text style={styles.quickChipText}>{label}</Text>
    </View>
  );
}

function SizeChip({
  size,
  isSelected,
  basePrice,
  onSelect,
}: {
  size: (typeof SIZES)[number];
  isSelected: boolean;
  basePrice: number;
  onSelect: (id: CoffeeSize) => void;
}): React.JSX.Element {
  return (
    <TouchableOpacity
      style={[styles.sizeChip, isSelected && styles.sizeChipSelected]}
      onPress={() => onSelect(size.id)}
      activeOpacity={0.8}
    >
      {/* Letra del tamaño */}
      <Text
        style={[styles.sizeLetter, isSelected && styles.sizeLetterSelected]}
      >
        {size.id}
      </Text>
      {/* Descripción */}
      <Text
        style={[styles.sizeLabel, isSelected && styles.sizeLabelSelected]}
      >
        {size.label}
      </Text>
      {/* Precio con extra */}
      <Text
        style={[styles.sizePrice, isSelected && styles.sizePriceSelected]}
      >
        ${(basePrice + size.extra).toFixed(2)}
      </Text>
    </TouchableOpacity>
  );
}

// ─── Estilos ─────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingBottom: 120,
  },

  // ─── Imagen ────────────────────────────────────────────────
  imageContainer: {
    width: SCREEN_WIDTH,
    height: IMAGE_HEIGHT,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute', top: 0, left: 0, bottom: 0, right: 0,
    backgroundColor: 'rgba(0,0,0,0.08)',
  },
  floatingHeader: {
    position: 'absolute',
    top: Spacing.md,
    left: Spacing.md,
    right: Spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.card,
  },
  shareBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.card,
  },
  categoryBadge: {
    position: 'absolute',
    bottom: Spacing.md,
    right: Spacing.md,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  categoryBadgeText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semiBold,
    color: Colors.primary,
  },

  // ─── Contenido ─────────────────────────────────────────────
  content: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -24,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.lg,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginBottom: Spacing.sm,
  },
  rating: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
  },
  reviewCount: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    flex: 1,
  },
  popularChip: {
    backgroundColor: Colors.accentLight,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
  },
  popularChipText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semiBold,
    color: Colors.primaryLight,
  },
  productName: {
    fontSize: FontSize.display,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    lineHeight: 40,
    marginBottom: Spacing.sm,
  },

  // ─── Quick Info ────────────────────────────────────────────
  quickInfo: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  quickChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    backgroundColor: Colors.surfaceSecondary,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  quickChipText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.medium,
    color: Colors.textSecondary,
  },

  // ─── Sections ──────────────────────────────────────────────
  section: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  description: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    lineHeight: 24,
  },

  // ─── Size Selector ─────────────────────────────────────────
  sizesRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  sizeChip: {
    flex: 1,
    alignItems: 'center',
    padding: Spacing.sm,
    borderRadius: BorderRadius.md,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    gap: 4,
  },
  sizeChipSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary,
  },
  sizeLetter: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
  },
  sizeLetterSelected: { color: Colors.textInverse },
  sizeLabel: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
  },
  sizeLabelSelected: { color: 'rgba(255,255,255,0.8)' },
  sizePrice: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semiBold,
    color: Colors.primaryLight,
  },
  sizePriceSelected: { color: Colors.accent },

  // ─── Quantity ──────────────────────────────────────────────
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
  },
  qtyBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.surfaceSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  qtyBtnDisabled: {
    borderColor: Colors.borderLight,
  },
  quantityText: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    minWidth: 32,
    textAlign: 'center',
  },

  // ─── Footer ────────────────────────────────────────────────
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    paddingBottom: Spacing.lg,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    ...Shadow.strong,
    shadowOffset: { width: 0, height: -4 },
    gap: Spacing.md,
  },
  priceContainer: {
    flex: 1,
  },
  priceLabel: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    fontWeight: FontWeight.medium,
  },
  priceValue: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
    color: Colors.primary,
  },
  addBtnContainer: {
    flex: 2,
  },

  // ─── Error State ───────────────────────────────────────────
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
    gap: Spacing.md,
  },
  errorEmoji: {
    fontSize: 56,
  },
  errorTitle: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  errorSubtitle: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
});

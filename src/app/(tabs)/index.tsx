/**
 * Home Screen — (tabs)/index.tsx
 *
 * ────────────────────────────────────────────────────────────────
 * ARQUITECTURA SENIOR:
 *
 * La pantalla es un "contenedor" / "controlador":
 * - Maneja el estado local de la UI (categoría seleccionada)
 * - Coordina los módulos (HomeHeader, CategoryFilter, ProductCard)
 * - Delega la UI a componentes, NO la implementa inline
 * - Navega usando router.push() de Expo Router
 *
 * ❌ ERROR JUNIOR: Escribir toda la UI, lógica y estilos en un solo archivo de 400+ líneas
 * ✅ SENIOR: Screen delgada que compone módulos especializados
 *
 * ❌ ERROR JUNIOR: Pasar el objeto Product completo como parámetro de navegación
 *   router.push({ pathname: '/product/[id]', params: { product: JSON.stringify(product) } })
 *
 * ✅ SENIOR: Pasar solo el ID, el detalle lo obtiene de la capa de datos
 *   router.push(`/product/${product.id}`)
 * ────────────────────────────────────────────────────────────────
 */

import React, { useState, useCallback } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// Módulos del dominio Home
import { HomeHeader } from '@/modules/home/HomeHeader';
import { CategoryFilter } from '@/modules/home/CategoryFilter';

// Componentes compartidos
import { ProductCard } from '@/shared/components/ProductCard';

// Datos y tipos
import {
  PRODUCTS,
  CATEGORIES,
  getProductsByCategory,
} from '@/data/products';
import type { Product, CoffeeCategory } from '@/shared/types';

// Context y constantes
import { useCart } from '@/context/CartContext';
import { Colors, Spacing, FontSize, FontWeight } from '@/constants';

// ─── Tipos ──────────────────────────────────────────────────────
type FilterCategory = CoffeeCategory | 'all';

// ─── Constantes ─────────────────────────────────────────────────
/** Productos destacados para el banner superior */
const FEATURED = PRODUCTS.filter((p) => p.isFeatured);

// ─── Componente ─────────────────────────────────────────────────

export default function HomeScreen(): React.JSX.Element {
  // ─── Estado local ────────────────────────────────────────────
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('all');

  // ─── Context ─────────────────────────────────────────────────
  const { addItem } = useCart();

  // ─── Datos derivados ─────────────────────────────────────────
  const filteredProducts = getProductsByCategory(selectedCategory);

  // ─── Handlers ────────────────────────────────────────────────

  /**
   * PATRÓN SENIOR: useCallback evita recrear la función en cada render.
   * Especialmente importante en listas grandes (FlatList).
   */
  const handleProductPress = useCallback((product: Product) => {
    // ✅ Solo pasamos el ID — no el objeto completo
    router.push(`/product/${product.id}`);
  }, []);

  const handleAddToCart = useCallback(
    (product: Product) => {
      addItem(product, 'M');
    },
    [addItem]
  );

  const handleCategorySelect = useCallback((category: FilterCategory) => {
    setSelectedCategory(category);
  }, []);

  // ─── Render ──────────────────────────────────────────────────

  /**
   * FlatList es la solución correcta para listas largas en React Native.
   * Virtualiza los elementos → solo renderiza lo visible en pantalla.
   *
   * ❌ ERROR JUNIOR: usar ScrollView + map() para listas → No hay virtualización
   * ✅ SENIOR: FlatList con keyExtractor y renderItem optimizados
   */
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}

        // ─── Header del FlatList ──────────────────────────────
        /**
         * Usamos ListHeaderComponent en lugar de poner el header
         * FUERA del FlatList. Así todo scrollea junto.
         *
         * ❌ ERROR JUNIOR: header + ScrollView + FlatList anidados
         * ✅ SENIOR: todo en ListHeaderComponent
         */
        ListHeaderComponent={
          <ListHeader
            selectedCategory={selectedCategory}
            onCategorySelect={handleCategorySelect}
            onFeaturedPress={handleProductPress}
            onFeaturedAddToCart={handleAddToCart}
          />
        }

        // ─── Empty state ──────────────────────────────────────
        ListEmptyComponent={<EmptyState />}

        // ─── Separador entre filas ────────────────────────────
        ItemSeparatorComponent={null}

        // ─── Render item ──────────────────────────────────────
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={handleProductPress}
            onAddToCart={handleAddToCart}
            layout="grid"
          />
        )}
      />
    </SafeAreaView>
  );
}

// ─── Sub-componentes ─────────────────────────────────────────────

/** Header completo del FlatList */
function ListHeader({
  selectedCategory,
  onCategorySelect,
  onFeaturedPress,
  onFeaturedAddToCart,
}: {
  selectedCategory: FilterCategory;
  onCategorySelect: (cat: FilterCategory) => void;
  onFeaturedPress: (product: Product) => void;
  onFeaturedAddToCart: (product: Product) => void;
}): React.JSX.Element {
  return (
    <View>
      {/* Cabecera con saludo */}
      <HomeHeader userName="Carlos" />

      {/* Banner del producto destacado */}
      {FEATURED.length > 0 && (
        <FeaturedBanner
          product={FEATURED[0]}
          onPress={onFeaturedPress}
          onAddToCart={onFeaturedAddToCart}
        />
      )}

      {/* Título de sección */}
      <SectionTitle
        title="Nuestro Menú"
        subtitle={`${PRODUCTS.length} bebidas disponibles`}
      />

      {/* Filtro de categorías */}
      <CategoryFilter
        categories={CATEGORIES}
        selected={selectedCategory}
        onSelect={onCategorySelect}
      />
    </View>
  );
}

/** Banner del producto destacado */
function FeaturedBanner({
  product,
  onPress,
  onAddToCart,
}: {
  product: Product;
  onPress: (p: Product) => void;
  onAddToCart: (p: Product) => void;
}): React.JSX.Element {
  return (
    <TouchableOpacity
      style={styles.featuredBanner}
      onPress={() => onPress(product)}
      activeOpacity={0.92}
    >
      {/* Imagen de fondo */}
      <View style={styles.featuredImageBg}>
        {/* Usamos expo-image para la imagen del banner */}
        <FeaturedImage uri={product.image} />
      </View>

      {/* Overlay oscuro para legibilidad */}
      <View style={styles.featuredOverlay} />

      {/* Contenido del banner */}
      <View style={styles.featuredContent}>
        <View style={styles.featuredBadge}>
          <Text style={styles.featuredBadgeText}>⭐ Destacado</Text>
        </View>
        <Text style={styles.featuredName}>{product.name}</Text>
        <View style={styles.featuredFooter}>
          <Text style={styles.featuredPrice}>${product.price.toFixed(2)}</Text>
          <TouchableOpacity
            style={styles.featuredAddBtn}
            onPress={() => onAddToCart(product)}
            activeOpacity={0.8}
          >
            <Ionicons name="add" size={20} color={Colors.primary} />
            <Text style={styles.featuredAddText}>Agregar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

/** Imagen del banner con expo-image */
function FeaturedImage({ uri }: { uri: string }): React.JSX.Element {
  // Importación inline para no mezclar imports de expo-image con el resto
  const { Image } = require('expo-image');
  return (
    <Image
      source={{ uri }}
      style={StyleSheet.absoluteFill}
      contentFit="cover"
      transition={400}
    />
  );
}

/** Título de sección */
function SectionTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}): React.JSX.Element {
  return (
    <View style={styles.sectionHeader}>
      <View>
        <Text style={styles.sectionTitle}>{title}</Text>
        {subtitle && <Text style={styles.sectionSubtitle}>{subtitle}</Text>}
      </View>
    </View>
  );
}

/** Estado vacío cuando no hay productos */
function EmptyState(): React.JSX.Element {
  return (
    <View style={styles.emptyState}>
      <Text style={styles.emptyEmoji}>☕</Text>
      <Text style={styles.emptyTitle}>Sin resultados</Text>
      <Text style={styles.emptySubtitle}>
        No hay bebidas en esta categoría por ahora.
      </Text>
    </View>
  );
}

// ─── Estilos ─────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  listContent: {
    paddingHorizontal: Spacing.md,
    paddingBottom: 100, // Espacio para el tab bar
  },
  columnWrapper: {
    gap: Spacing.sm,
    justifyContent: 'space-between',
  },

  // ─── Featured Banner ───────────────────────────────────────
  featuredBanner: {
    height: 200,
    borderRadius: 24,
    overflow: 'hidden',
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    position: 'relative',
  },
  featuredImageBg: {
    position: 'absolute', top: 0, left: 0, bottom: 0, right: 0,
    backgroundColor: Colors.surfaceSecondary,
  },
  featuredOverlay: {
    position: 'absolute', top: 0, left: 0, bottom: 0, right: 0,
    backgroundColor: 'rgba(20, 10, 5, 0.45)',
  },
  featuredContent: {
    flex: 1,
    padding: Spacing.md,
    justifyContent: 'flex-end',
  },
  featuredBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderRadius: 999,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    marginBottom: Spacing.sm,
  },
  featuredBadgeText: {
    fontSize: 11,
    fontWeight: FontWeight.semiBold,
    color: Colors.textPrimary,
  },
  featuredName: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.textInverse,
    marginBottom: Spacing.sm,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  featuredFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  featuredPrice: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
    color: Colors.textInverse,
  },
  featuredAddBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    backgroundColor: Colors.textInverse,
    borderRadius: 999,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  featuredAddText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semiBold,
    color: Colors.primary,
  },

  // ─── Section ───────────────────────────────────────────────
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.xs,
    marginTop: Spacing.sm,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
  },
  sectionSubtitle: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    marginTop: 2,
  },

  // ─── Empty State ────────────────────────────────────────────
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing.xxl,
    paddingHorizontal: Spacing.xl,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: Spacing.md,
  },
  emptyTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  emptySubtitle: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
});

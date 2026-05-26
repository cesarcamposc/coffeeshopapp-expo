/**
 * Datos Mock de Productos — CoffeeShop App
 *
 * ────────────────────────────────────────────────────
 * BUENA PRÁCTICA SENIOR:
 * Los datos mock están en su propia capa (data/).
 * En producción, esto se reemplaza por una llamada API
 * sin tocar los componentes. Separación de responsabilidades.
 *
 * ❌ ERROR JUNIOR: poner datos hardcodeados dentro del componente
 * ✅ SENIOR: capa de datos separada con funciones de acceso
 * ────────────────────────────────────────────────────
 *
 * Imágenes: Unsplash (libres de uso, sin API key)
 */

import type { Product, CoffeeCategory } from '@/shared/types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Cappuccino Clásico',
    description:
      'La perfecta combinación de espresso intenso, leche vaporizada sedosa y una corona de espuma densa. Nuestro cappuccino artesanal es preparado con granos de origen único tostados en casa, creando un balance perfecto entre el amargor del café y la dulzura natural de la leche.',
    price: 4.5,
    image:
      'https://images.unsplash.com/photo-1534778101976-62847782c213?w=800&q=80',
    category: 'cappuccino',
    rating: 4.8,
    reviewCount: 324,
    isPopular: true,
    isFeatured: true,
    calories: 120,
  },
  {
    id: '2',
    name: 'Latte de Vainilla',
    description:
      'Doble espresso envuelto en leche micro-espumada con nuestro jarabe artesanal de vainilla de Madagascar. Suave, cremoso y con notas dulces que complementan la intensidad del café sin opacarla. El favorito de quienes buscan elegancia en cada sorbo.',
    price: 5.0,
    image:
      'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=800&q=80',
    category: 'latte',
    rating: 4.7,
    reviewCount: 512,
    isPopular: true,
    calories: 190,
  },
  {
    id: '3',
    name: 'Espresso Romano',
    description:
      'Concentrado de café de origen etíope, extraído con precisión a 93°C durante 25 segundos. Cuerpo denso, crema color avellana y un retrogusto prolongado con notas de frutos rojos y chocolate oscuro. Para el purista del café.',
    price: 3.0,
    image:
      'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=800&q=80',
    category: 'espresso',
    rating: 4.9,
    reviewCount: 198,
    calories: 5,
  },
  {
    id: '4',
    name: 'Mocha Oscuro',
    description:
      'Espresso doble fundido con chocolate negro 70% de cacao, cubierto de leche vaporizada y una generosa capa de crema chantilly. Una experiencia indulgente que equilibra el carácter robusto del café con la profundidad del chocolate artesanal.',
    price: 5.5,
    image:
      'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&q=80',
    category: 'mocha',
    rating: 4.6,
    reviewCount: 287,
    isPopular: true,
    calories: 290,
  },
  {
    id: '5',
    name: 'Americano Negro',
    description:
      'Espresso de triple extracción diluido con agua caliente filtrada en proporción áurea 1:3. Limpio, directo y honesto. Resalta los matices del grano sin interferencias — aromas a nuez tostada, acidez brillante y cuerpo medio con final seco y prolongado.',
    price: 3.5,
    image:
      'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800&q=80',
    category: 'americano',
    rating: 4.5,
    reviewCount: 156,
    calories: 10,
  },
  {
    id: '6',
    name: 'Cold Brew Reserve',
    description:
      'Granos de Colombia Huila molidos gruesos e infundidos en agua filtrada fría durante 20 horas. El resultado: una bebida de baja acidez, increíblemente suave, con dulzura natural y notas de caramelo y frutos secos. Servido sobre hielo negro para evitar dilución.',
    price: 6.0,
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80',
    category: 'cold',
    rating: 4.9,
    reviewCount: 441,
    isPopular: true,
    isFeatured: true,
    calories: 15,
  },
];

/** Categorías disponibles para el filtro */
export const CATEGORIES: Array<{ id: CoffeeCategory | 'all'; label: string }> =
  [
    { id: 'all', label: 'Todos' },
    { id: 'espresso', label: 'Espresso' },
    { id: 'cappuccino', label: 'Cappuccino' },
    { id: 'latte', label: 'Latte' },
    { id: 'mocha', label: 'Mocha' },
    { id: 'americano', label: 'Americano' },
    { id: 'cold', label: 'Cold Brew' },
  ];

// ─── Funciones de acceso a datos ────────────────────────────────
// BUENA PRÁCTICA: nunca accedas al array directamente desde componentes.
// Usa estas funciones. Mañana pueden hacer fetch a una API.

/** Obtiene un producto por su ID */
export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

/** Filtra productos por categoría */
export function getProductsByCategory(
  category: CoffeeCategory | 'all'
): Product[] {
  if (category === 'all') return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === category);
}

/** Obtiene los productos destacados */
export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.isFeatured);
}

/** Obtiene los productos más populares */
export function getPopularProducts(): Product[] {
  return PRODUCTS.filter((p) => p.isPopular);
}

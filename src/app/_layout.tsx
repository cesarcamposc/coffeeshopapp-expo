/**
 * Root Layout — _layout.tsx
 *
 * ────────────────────────────────────────────────────────────────
 * ARQUITECTURA SENIOR — Expo Router:
 *
 * Este archivo es el PUNTO DE ENTRADA de toda la app.
 * Aquí se:
 * 1. Envuelve el árbol con Providers (CartProvider)
 * 2. Configura el Stack Navigator raíz
 * 3. Maneja la splash screen
 *
 * ❌ ERROR JUNIOR: Poner el Provider adentro de una pantalla específica
 * ✅ SENIOR: Provider en el layout raíz → disponible en TODA la app
 *
 * ¿Por qué Stack en la raíz?
 * Porque necesitamos que /product/[id] haga "push" sobre los tabs.
 * El Stack raíz contiene el grupo (tabs) Y la ruta del producto.
 * ────────────────────────────────────────────────────────────────
 */

import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { CartProvider } from '@/context/CartContext';
import { Colors } from '@/constants';

// Mantiene la splash screen hasta que la app esté lista
SplashScreen.preventAutoHideAsync();

export default function RootLayout(): React.JSX.Element {
  useEffect(() => {
    // Oculta la splash screen una vez montado el layout
    SplashScreen.hideAsync();
  }, []);

  return (
    /**
     * CartProvider envuelve TODO el árbol de navegación.
     * Cualquier componente dentro puede usar useCart().
     */
    <CartProvider>
      <StatusBar style="dark" />

      {/**
       * Stack raíz:
       * - (tabs): el grupo de tabs (Home, Cart, Profile)
       * - product/[id]: la pantalla de detalle (se apila sobre los tabs)
       *
       * screenOptions={{ headerShown: false }} en el grupo (tabs)
       * porque los tabs ya tienen su propio header si es necesario.
       */}
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Colors.background },
          headerTintColor: Colors.primary,
          headerTitleStyle: {
            fontWeight: '700',
            color: Colors.textPrimary,
            fontSize: 18,
          },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: Colors.background },
          animation: 'slide_from_right',
        }}
      >
        {/* El grupo de tabs no muestra header del Stack raíz */}
        <Stack.Screen
          name="(tabs)"
          options={{ headerShown: false }}
        />

        {/* Pantalla de detalle — se apila con animación sobre los tabs */}
        <Stack.Screen
          name="product/[id]"
          options={{
            headerShown: false, // Header personalizado dentro de la pantalla
            presentation: 'card',
            animation: 'slide_from_bottom',
          }}
        />
      </Stack>
    </CartProvider>
  );
}

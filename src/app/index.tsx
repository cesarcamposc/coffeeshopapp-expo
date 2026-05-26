import { Redirect } from 'expo-router';

export default function Index() {
  // Redirigir la ruta raíz a la primera pestaña (Home)
  return <Redirect href="/(tabs)" />;
}

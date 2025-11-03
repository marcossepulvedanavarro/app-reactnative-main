// app/_layout.tsx
import { Redirect, Stack, useSegments } from 'expo-router';
import { useEffect, useState } from 'react';
import { AuthProvider, useAuth } from '../components/context/auth-context';

function GuardedStack() {
  const { user, restore } = useAuth();
  const segments = useSegments();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      await restore();
      setReady(true);
    })();
  }, []);

  if (!ready) return null;

  const inAuthGroup = segments[0] === '(tabs)';

  if (!user && inAuthGroup) return <Redirect href="/login" />;
  if (user && segments[0] === 'login') return <Redirect href="/(tabs)" />;


  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <GuardedStack />
    </AuthProvider>
  );
}



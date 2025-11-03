// app/(tabs)/index.tsx
import { useAuth } from '@/components/context/auth-context';
import AppButton from '@/components/ui/AppButton';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function HomeLikeVideo() {
  const { user, logout } = useAuth();
  const [count, setCount] = useState(1);
  const [enabled, setEnabled] = useState(false);

  return (
    <View style={styles.c}>
      <Text style={styles.title}>Bienvenido {user?.email ?? user?.name ?? 'usuario'}</Text>

      <Text style={styles.sub}>Este es un contador: {count}</Text>
      <AppButton title="Incrementar" onPress={() => setCount(c => c + 1)} />

      <Text style={styles.sub}>El Interruptor está {enabled ? 'Encendido' : 'Apagado'}</Text>
      <AppButton title="Interruptor" variant="secondary" onPress={() => setEnabled(v => !v)} />

      <Text style={styles.small}>Hola {user?.email ?? user?.name}</Text>

      <AppButton title="Abrir Modal" onPress={() => router.push('/modal')} />
      <AppButton title="Logout" onPress={logout} /> 
    </View>
  );
}

const styles = StyleSheet.create({
  c: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 6, padding: 20, width: '100%' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 10, textAlign: 'center' },
  sub: { fontSize: 14, color: '#444', marginVertical: 6, textAlign: 'center' },
  small: { fontSize: 13, color: '#666', marginBottom: 6, textAlign: 'center' },
});



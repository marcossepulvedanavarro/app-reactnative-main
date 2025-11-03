// components/context/auth-context.tsx
import * as SecureStore from 'expo-secure-store';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

type User = { id: string; name: string; token: string; email: string } | null;

type AuthContextType = {
  user: User;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  restore: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>(null);

  const restore = async () => {
    const token = await SecureStore.getItemAsync('token');
    const name  = await SecureStore.getItemAsync('name');
    const id    = await SecureStore.getItemAsync('id');
    const email = await SecureStore.getItemAsync('email');
    if (token && id && name && email) setUser({ id, name, token, email });
  };

  useEffect(() => { restore(); }, []);

  const login = async (email: string, password: string) => {
    const ok = email.trim().toLowerCase() === 'test@test.com' && password === '123456';
    if (!ok) throw new Error('Credenciales inválidas');

    const fakeUser = { id: '1', name: 'Marcos', token: 'abc123', email };
    await SecureStore.setItemAsync('token', fakeUser.token);
    await SecureStore.setItemAsync('name',  fakeUser.name);
    await SecureStore.setItemAsync('id',    fakeUser.id);
    await SecureStore.setItemAsync('email', fakeUser.email);
    setUser(fakeUser);
  };

  const logout = async () => {
    await SecureStore.deleteItemAsync('token');
    await SecureStore.deleteItemAsync('name');
    await SecureStore.deleteItemAsync('id');
    await SecureStore.deleteItemAsync('email');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, restore }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);
const STORAGE_KEY = 'yapero.session';

// Usuarios de demostración. En un proyecto real esto vendría de tu servicio
// de autenticación (Segurinet) vía una llamada al backend.
const DEMO_USERS = {
  T00001: {
    password: '123456',
    name: 'Guillermo Buchhammer',
    role: 'administrador',
    roleLabel: 'Administrador',
  },
  T00002: {
    password: '123456',
    name: 'PRUEBA 2 SUPERVISOR',
    role: 'supervisor',
    roleLabel: 'Supervisor',
  },
  T00003: {
    password: '123456',
    name: 'PRUEBA 3 AGENTE',
    role: 'agente',
    roleLabel: 'Agente',
  },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  // Restaura la sesión al cargar (persistencia solo de pestaña, vía sessionStorage)
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {
      // sessionStorage no disponible (SSR) o dato corrupto: se ignora
    } finally {
      setReady(true);
    }
  }, []);

  const login = ({ matricula, password }) => {
    const record = DEMO_USERS[matricula?.trim().toUpperCase()];
    if (!record || record.password !== password) {
      return { ok: false, message: 'Matrícula o contraseña incorrecta.' };
    }
    const nextUser = {
      matricula: matricula.trim().toUpperCase(),
      name: record.name,
      role: record.role,
      roleLabel: record.roleLabel,
    };
    setUser(nextUser);
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
    return { ok: true };
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem(STORAGE_KEY);
  };

  const value = useMemo(() => ({ user, ready, login, logout }), [user, ready]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  return ctx;
}

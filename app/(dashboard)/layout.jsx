'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { ClientesProvider } from '../../context/ClientesContext';
import Header from '../../components/layout/Header';
import Sidebar from '../../components/layout/Sidebar';
import Footer from '../../components/layout/Footer';

export default function DashboardLayout({ children }) {
  const { user, ready } = useAuth();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (ready && !user) {
      router.replace('/login');
    }
  }, [ready, user, router]);

  if (!ready || !user) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--color-text-muted)',
          fontSize: 13.5,
        }}
      >
        Cargando…
      </div>
    );
  }

  return (
    <ClientesProvider>
      <div className="app-shell">
        <Header />
        <div className="app-body">
          <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((v) => !v)} />
          <main className="app-main">{children}</main>
        </div>
        <Footer />
      </div>
    </ClientesProvider>
  );
}

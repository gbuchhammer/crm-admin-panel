'use client';

import { createContext, useContext, useState, useMemo, useEffect } from 'react';

const PageTitleContext = createContext(null);

export function PageTitleProvider({ children }) {
  const [title, setTitle] = useState('');
  const value = useMemo(() => ({ title, setTitle }), [title]);
  return <PageTitleContext.Provider value={value}>{children}</PageTitleContext.Provider>;
}

export function usePageTitleContext() {
  const ctx = useContext(PageTitleContext);
  if (!ctx) throw new Error('usePageTitleContext debe usarse dentro de <PageTitleProvider>');
  return ctx;
}

// Hook de conveniencia: cada página llama usePageTitle('Dashboard') para que el
// Header muestre ese título mientras la página esté montada.
export function usePageTitle(title) {
  const { setTitle } = usePageTitleContext();
  useEffect(() => {
    setTitle(title);
    return () => setTitle('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title]);
}

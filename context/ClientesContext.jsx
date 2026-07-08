'use client';

import { createContext, useContext, useMemo, useState } from 'react';
import { searchUser, BLOCK_REASONS, ABONO_CASUISTICAS, DEBITO_CASUISTICAS } from '../lib/mockApi';
import { formatCelular, shortName } from '../lib/format';

const ClientesContext = createContext(null);

function emptyMoneyForm(casuisticas) {
  return {
    monto: '',
    numeroReclamo: '',
    fechaIncidencia: '',
    casuistica: casuisticas[0],
    comentarios: '',
    submitting: false,
    lastResult: null,
  };
}

function buildTab({ key, identifierLabel, name, data }) {
  return {
    key,
    identifierLabel,
    name,
    data,
    innerTab: 'saldo',
    email: data.correo,
    block: { motivo: BLOCK_REASONS[0], comentario: '', confirming: false, executing: false, lastBlock: null },
    unblock: { comentario: '', confirming: false, executing: false },
    biometric: { link: null, generating: false, verifying: false, status: null, match: null },
    abono: emptyMoneyForm(ABONO_CASUISTICAS),
    debito: emptyMoneyForm(DEBITO_CASUISTICAS),
    pin: { confirming: false, executing: false, lastResult: null },
  };
}

// Este provider vive en el layout del grupo (dashboard), por lo que NO se
// desmonta al navegar entre Dashboard / Clientes / Configuración — las
// búsquedas y pestañas abiertas se mantienen intactas.
export function ClientesProvider({ children }) {
  const [searchType, setSearchType] = useState('celular');
  const [searchValue, setSearchValue] = useState('');
  const [searchComplemento, setSearchComplemento] = useState('');
  const [status, setStatus] = useState('idle');

  const [tabs, setTabs] = useState([]);
  const [activeKey, setActiveKey] = useState('search');

  const runSearch = async (type, value, complemento = '') => {
    if (!value.trim()) return;
    setStatus('loading');

    const result = await searchUser({ type, value, complemento });

    if (!result.found) {
      setStatus('notfound');
      return;
    }

    const isCelularSearch = type === 'celular';
    const identifierLabel = isCelularSearch ? formatCelular(result.data.celular) : result.data.dni;
    const newTab = buildTab({
      key: result.data.dni,
      identifierLabel,
      name: shortName(result.data.nombre),
      data: result.data,
    });

    setTabs((prev) => {
      if (prev.some((t) => t.key === newTab.key)) return prev;
      return [...prev, newTab];
    });
    setActiveKey(newTab.key);
    setStatus('idle');
  };

  const handleSubmitSearch = () => runSearch(searchType, searchValue, searchComplemento);

  const handleSelectTab = (key) => setActiveKey(key);

  const handleCloseTab = (key) => {
    setTabs((prev) => prev.filter((t) => t.key !== key));
    setActiveKey((current) => (current === key ? 'search' : current));
  };

  const handleNewSearch = () => {
    setActiveKey('search');
    setStatus('idle');
    setSearchValue('');
    setSearchComplemento('');
  };

  const patchTab = (key, patch) => {
    setTabs((prev) =>
      prev.map((t) => {
        if (t.key !== key) return t;
        const next = { ...t, ...patch };
        if (patch.data) next.data = { ...t.data, ...patch.data };
        return next;
      })
    );
  };

  const activeTab = tabs.find((t) => t.key === activeKey) || null;

  const value = useMemo(
    () => ({
      searchType,
      setSearchType,
      searchValue,
      setSearchValue,
      searchComplemento,
      setSearchComplemento,
      status,
      tabs,
      activeKey,
      activeTab,
      runSearch,
      handleSubmitSearch,
      handleSelectTab,
      handleCloseTab,
      handleNewSearch,
      patchTab,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [searchType, searchValue, searchComplemento, status, tabs, activeKey, activeTab]
  );

  return <ClientesContext.Provider value={value}>{children}</ClientesContext.Provider>;
}

export function useClientes() {
  const ctx = useContext(ClientesContext);
  if (!ctx) throw new Error('useClientes debe usarse dentro de <ClientesProvider>');
  return ctx;
}

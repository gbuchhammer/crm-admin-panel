'use client';

import { Suspense, useEffect, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAuth } from '../../../context/AuthContext';
import { usePageTitle } from '../../../context/PageTitleContext';
import { useClientes } from '../../../context/ClientesContext';
import TabBar from '../../../components/clientes/TabBar';
import SearchPanel from '../../../components/clientes/SearchPanel';
import ClientInfoCard from '../../../components/clientes/ClientInfoCard';
import ClientTabsPanel from '../../../components/clientes/ClientTabsPanel';
import './clientes.css';

function ClientesPageInner() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'administrador';
  const searchParams = useSearchParams();
  const ranQueryRef = useRef(false);

  const {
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
  } = useClientes();

  usePageTitle(activeKey === 'search' ? 'Búsqueda de Cliente' : 'Panel del Cliente');

  // Preselecciona una búsqueda si viene desde el buscador general del Header (?q=)
  useEffect(() => {
    const q = searchParams.get('q');
    if (q && !ranQueryRef.current) {
      ranQueryRef.current = true;
      setSearchValue(q);
      setSearchType('celular');
      runSearch('celular', q);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  return (
    <div className="clientes">
      <TabBar
        tabs={tabs}
        activeKey={activeKey}
        onSelect={handleSelectTab}
        onClose={handleCloseTab}
        onNewSearch={handleNewSearch}
      />

      {activeKey === 'search' || !activeTab ? (
        <SearchPanel
          searchType={searchType}
          onSearchTypeChange={setSearchType}
          searchValue={searchValue}
          onSearchValueChange={setSearchValue}
          searchComplemento={searchComplemento}
          onSearchComplementoChange={setSearchComplemento}
          onSubmit={handleSubmitSearch}
          status={status}
        />
      ) : (
        <div className="clientes__workspace">
          <ClientInfoCard
            data={activeTab.data}
            email={activeTab.email}
            onEmailChange={(email) => patchTab(activeTab.key, { email })}
            onEmailSaved={(email) => patchTab(activeTab.key, { data: { correo: email } })}
          />
          <ClientTabsPanel
            tab={activeTab}
            isAdmin={isAdmin}
            onInnerTabChange={(innerTab) => patchTab(activeTab.key, { innerTab })}
            onPatchTab={(patch) => patchTab(activeTab.key, patch)}
          />
        </div>
      )}
    </div>
  );
}

export default function ClientesPage() {
  return (
    <Suspense fallback={null}>
      <ClientesPageInner />
    </Suspense>
  );
}

'use client';

import { UserSearch, Phone, IdCard, ShieldCheck, SearchX, Loader2 } from 'lucide-react';

const SEARCH_TYPES = [
  { value: 'celular', label: 'Celular' },
  { value: 'carnet', label: 'Carnet' },
];

function onlyDigits(value) {
  return value.replace(/\D/g, '');
}

export default function SearchPanel({
  searchType,
  onSearchTypeChange,
  searchValue,
  onSearchValueChange,
  searchComplemento,
  onSearchComplementoChange,
  onSubmit,
  status,
}) {
  const isCelular = searchType === 'celular';
  const canSubmit = searchValue.trim().length > 0;

  return (
    <div className="search-panel">
      <section className="card search-panel__form-card">
        <header className="card__header">
          <UserSearch size={16} className="card__header-icon" />
          <h2>Búsqueda de Cliente</h2>
        </header>
        <form
          className="card__body search-panel__form"
          onSubmit={(e) => {
            e.preventDefault();
            if (canSubmit) onSubmit();
          }}
        >
          <div>
            <label className="field-label">Tipo de búsqueda</label>
            <div className="search-type-tabs" role="tablist">
              {SEARCH_TYPES.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  role="tab"
                  aria-selected={searchType === opt.value}
                  className={`search-type-tabs__tab ${searchType === opt.value ? 'is-active' : ''}`}
                  onClick={() => {
                    onSearchTypeChange(opt.value);
                    onSearchValueChange('');
                    onSearchComplementoChange('');
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {isCelular ? (
            <div>
              <label className="field-label" htmlFor="identificador">
                Identificador
              </label>
              <div className="input-with-icon">
                <span className="input-with-icon__icon">
                  <Phone size={16} />
                </span>
                <input
                  id="identificador"
                  type="tel"
                  inputMode="numeric"
                  placeholder="INGRESE CELULAR"
                  value={searchValue}
                  onChange={(e) => onSearchValueChange(onlyDigits(e.target.value))}
                />
              </div>
            </div>
          ) : (
            <>
              <div>
                <label className="field-label" htmlFor="identificador-carnet">
                  Identificador
                </label>
                <div className="input-with-icon">
                  <span className="input-with-icon__icon">
                    <IdCard size={16} />
                  </span>
                  <input
                    id="identificador-carnet"
                    type="text"
                    inputMode="numeric"
                    placeholder="INGRESE CARNET"
                    value={searchValue}
                    onChange={(e) => onSearchValueChange(onlyDigits(e.target.value))}
                  />
                </div>
              </div>
              <div>
                <label className="field-label" htmlFor="complemento">
                  Complemento <span className="field-label__optional">(opcional)</span>
                </label>
                <div className="input-with-icon">
                  <span className="input-with-icon__icon">
                    <IdCard size={16} />
                  </span>
                  <input
                    id="complemento"
                    type="text"
                    placeholder="INGRESE COMPLEMENTO"
                    value={searchComplemento}
                    onChange={(e) => onSearchComplementoChange(e.target.value)}
                  />
                </div>
              </div>
            </>
          )}

          <button
            className="btn btn--accent search-panel__submit"
            type="submit"
            disabled={status === 'loading' || !canSubmit}
          >
            <UserSearch size={15} />
            {status === 'loading' ? 'Buscando…' : 'Buscar Cliente'}
          </button>
        </form>
      </section>

      <div className="search-panel__notice">
        <ShieldCheck size={18} />
        <div>
          <strong>Búsqueda Segura</strong>
          <p>
            Todas las consultas quedan registradas por políticas de seguridad. Asegúrese de
            contar con la autorización del cliente.
          </p>
        </div>
      </div>

      <section className="search-panel__preview">
        {status === 'loading' && (
          <>
            <Loader2 size={40} className="spin" />
            <h3>Buscando cliente…</h3>
            <p>Estamos consultando la información en los sistemas de YP.</p>
          </>
        )}

        {status === 'notfound' && (
          <>
            <SearchX size={40} />
            <h3>No se encontraron resultados</h3>
            <p>Verifica el número de celular o carnet ingresado e intenta nuevamente.</p>
          </>
        )}

        {status === 'idle' && (
          <>
            <UserSearch size={40} />
            <h3>Listo para buscar</h3>
            <p>
              Ingrese el número de celular o carnet en el panel lateral para cargar el perfil
              del cliente, su historial de transacciones y estados de cuenta.
            </p>
          </>
        )}
      </section>
    </div>
  );
}

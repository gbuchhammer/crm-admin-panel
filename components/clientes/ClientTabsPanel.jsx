'use client';

import { Lock } from 'lucide-react';
import SaldoMovimientosTab from './tabs/SaldoMovimientosTab';
import BloqueoDesbloqueoTab from './tabs/BloqueoDesbloqueoTab';
import ValidacionBiometricaTab from './tabs/ValidacionBiometricaTab';
import AbonosDebitosTab from './tabs/AbonosDebitosTab';
import ReseteoPinTab from './tabs/ReseteoPinTab';

const TABS = [
  { key: 'saldo', label: 'Saldo y Movimientos', adminOnly: false },
  { key: 'bloqueo', label: 'Bloqueo/Desbloqueo', adminOnly: true },
  { key: 'biometria', label: 'Validación Biométrica', adminOnly: false },
  { key: 'abonos', label: 'Abonos-Débitos', adminOnly: false },
  { key: 'pin', label: 'Reseteo PIN', adminOnly: false },
];

export default function ClientTabsPanel({ tab, isAdmin, onInnerTabChange, onPatchTab }) {
  const activeInnerTab = tab.innerTab;

  const handleTabClick = (key, adminOnly) => {
    if (adminOnly && !isAdmin) return;
    onInnerTabChange(key);
  };

  return (
    <section className="card client-tabs-card">
      <nav className="client-tabs__nav" aria-label="Opciones del cliente">
        {TABS.map(({ key, label, adminOnly }) => {
          const disabled = adminOnly && !isAdmin;
          return (
            <button
              key={key}
              type="button"
              className={`client-tabs__tab ${activeInnerTab === key ? 'is-active' : ''} ${disabled ? 'is-disabled' : ''}`}
              onClick={() => handleTabClick(key, adminOnly)}
              disabled={disabled}
              title={disabled ? 'Disponible solo para el perfil Administrador' : undefined}
            >
              {label}
              {disabled && <Lock size={12} />}
            </button>
          );
        })}
      </nav>

      <div className="client-tabs__body">
        {activeInnerTab === 'saldo' && <SaldoMovimientosTab data={tab.data} />}
        {activeInnerTab === 'bloqueo' && isAdmin && (
          <BloqueoDesbloqueoTab tab={tab} onPatchTab={onPatchTab} />
        )}
        {activeInnerTab === 'biometria' && <ValidacionBiometricaTab tab={tab} onPatchTab={onPatchTab} />}
        {activeInnerTab === 'abonos' && <AbonosDebitosTab tab={tab} onPatchTab={onPatchTab} />}
        {activeInnerTab === 'pin' && <ReseteoPinTab tab={tab} onPatchTab={onPatchTab} />}
      </div>
    </section>
  );
}

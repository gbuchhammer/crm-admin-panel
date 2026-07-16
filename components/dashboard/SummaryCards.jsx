'use client';

import { Users, ShieldAlert, Link2, Banknote, KeyRound } from 'lucide-react';

export const SUMMARY_CARDS = [
  {
    key: 'clientes',
    icon: Users,
    tone: 'primary',
    metrics: (s) => [{ value: s.clientesAtendidos, label: 'Clientes Atendidos' }],
  },
  {
    key: 'bloqueos',
    icon: ShieldAlert,
    tone: 'danger',
    metrics: (s) => [
      { value: s.bloqueos, label: 'Bloqueos' },
      { value: s.desbloqueos, label: 'Desbloqueos' },
    ],
  },
  {
    key: 'enlaces',
    icon: Link2,
    tone: 'accent',
    metrics: (s) => [{ value: s.enlaces, label: 'Enlaces de Validación' }],
  },
  {
    key: 'abonos',
    icon: Banknote,
    tone: 'primary',
    metrics: (s) => [
      { value: s.abonos, label: 'Abonos' },
      { value: s.debitos, label: 'Débitos' },
    ],
  },
  {
    key: 'reseteos',
    icon: KeyRound,
    tone: 'accent',
    metrics: (s) => [{ value: s.reseteos, label: 'Reseteos de PIN' }],
  },
];

export default function SummaryCards({ summary, activeKey, onSelect }) {
  return (
    <div className="summary-cards">
      {SUMMARY_CARDS.map(({ key, icon: Icon, tone, metrics }) => {
        const values = metrics(summary);
        const isActive = activeKey === key;
        return (
          <button
            key={key}
            type="button"
            className={`summary-card summary-card--${tone} ${isActive ? 'is-active' : ''}`}
            onClick={() => onSelect(key)}
            aria-pressed={isActive}
          >
            <span className="summary-card__icon">
              <Icon size={20} />
            </span>
            <div className="summary-card__values">
              {values.map((v) => (
                <p key={v.label} className="summary-card__row">
                  <span className="summary-card__number">{v.value}</span>
                  <span className="summary-card__label">{v.label}</span>
                </p>
              ))}
            </div>
          </button>
        );
      })}
    </div>
  );
}

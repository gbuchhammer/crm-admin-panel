'use client';

import { Plus, X } from 'lucide-react';
import { formatCelular } from '../../lib/format';

export default function TabBar({ tabs, activeKey, onSelect, onClose, onNewSearch }) {
  return (
    <div className="tabbar">
      <button
        type="button"
        className={`tabbar__pill tabbar__pill--new ${activeKey === 'search' ? 'is-active' : ''}`}
        onClick={onNewSearch}
      >
        <Plus size={14} />
        Nueva Búsqueda
      </button>

      {tabs.map((tab) => (
        <span key={tab.key} className={`tabbar__pill ${activeKey === tab.key ? 'is-active' : ''}`}>
          <button type="button" className="tabbar__pill-label" onClick={() => onSelect(tab.key)}>
            {tab.identifierLabel} <span className="tabbar__pill-sep">|</span> {tab.name}
          </button>
          <button
            type="button"
            className="tabbar__pill-close"
            onClick={() => onClose(tab.key)}
            aria-label={`Cerrar ${tab.name}`}
          >
            <X size={13} />
          </button>
        </span>
      ))}
    </div>
  );
}

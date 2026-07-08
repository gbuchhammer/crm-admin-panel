'use client';

import { Bell, Landmark, Filter } from 'lucide-react';

const SECTIONS = [
  { key: 'canal', label: 'Canal de notificación', icon: Bell },
  { key: 'limites', label: 'Límites de Abono', icon: Landmark },
];

export default function ConfigSidebar({ active, onSelect }) {
  return (
    <aside className="config-sidebar">
      <div className="config-sidebar__header">
        <span>CONFIGURACIÓN GLOBAL</span>
        <Filter size={14} />
      </div>
      <nav>
        <ul>
          {SECTIONS.map(({ key, label, icon: Icon }) => (
            <li key={key}>
              <button
                type="button"
                className={`config-sidebar__item ${active === key ? 'is-active' : ''}`}
                onClick={() => onSelect(key)}
              >
                <Icon size={16} />
                {label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

'use client';

import { useEffect, useState } from 'react';
import {
  ShieldQuestion,
  Landmark,
  ShieldAlert,
  Gavel,
  ShieldCheck,
  Smartphone,
  UserX,
  AlertCircle,
  Phone,
  Activity,
  Eye,
} from 'lucide-react';
import { getBlockCategories, getSecurityAgents } from '../../../lib/mockDashboard';
import DataTable from '../DataTable';

const ICONS = {
  ShieldQuestion,
  Landmark,
  ShieldAlert,
  Gavel,
  ShieldCheck,
  Smartphone,
  UserX,
  AlertCircle,
  Phone,
  Activity,
};

export default function BloqueosDesbloqueosDetail({ period }) {
  const [categories, setCategories] = useState(null);
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([getBlockCategories(period), getSecurityAgents(period)]).then(([cats, ags]) => {
      if (!active) return;
      setCategories(cats);
      setAgents(ags);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [period]);

  if (loading || !categories) {
    return <p className="detail-loading">Cargando…</p>;
  }

  const columns = [
    { key: 'nombre', label: 'Nombre de Usuario' },
    { key: 'rol', label: 'Rol' },
    { key: 'bloqueos', label: 'Total Bloqueos' },
    { key: 'desbloqueos', label: 'Total Desbloqueos' },
    {
      key: 'acciones',
      label: 'Acciones',
      exportValue: () => '',
      render: () => (
        <button type="button" className="data-table__icon-btn" title="Próximamente">
          <Eye size={15} />
        </button>
      ),
    },
  ];

  return (
    <div className="bd-detail">
      <div className="bd-detail__categories">
        {categories.map((cat) => {
          const Icon = ICONS[cat.icon] || ShieldAlert;
          const total = cat.bloqueos + cat.desbloqueos || 1;
          const pct = Math.round((cat.bloqueos / total) * 100);
          return (
            <div key={cat.key} className="category-card">
              <span className="category-card__icon">
                <Icon size={17} />
              </span>
              <span className="category-card__label">{cat.label}</span>
              <p className="category-card__row">
                <strong className="category-card__num category-card__num--danger">{cat.bloqueos}</strong> BLOQUEOS
              </p>
              <p className="category-card__row">
                <strong className="category-card__num category-card__num--accent">{cat.desbloqueos}</strong>{' '}
                DESBLOQUEOS
              </p>
              <div className="category-card__bar">
                <span style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      <DataTable
        title="Detalle de la Gestión"
        subtitle="Agentes con mayor volumen de operaciones en el periodo"
        columns={columns}
        rows={agents}
        pageSize={4}
        exportFilename="bloqueos-desbloqueos"
      />
    </div>
  );
}

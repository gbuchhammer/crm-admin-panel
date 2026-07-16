'use client';

import { useEffect, useState } from 'react';
import { getPinAgents } from '../../../lib/mockDashboard';
import DataTable from '../DataTable';

export default function ReseteosPinDetail({ period }) {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getPinAgents(period).then((res) => {
      if (!active) return;
      setAgents(res);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [period]);

  if (loading) return <p className="detail-loading">Cargando…</p>;

  const columns = [
    {
      key: 'nombre',
      label: 'Agente',
      render: (row) => (
        <div className="ad-detail__user">
          <span className="ad-detail__user-name">{row.nombre}</span>
          <span className="ad-detail__user-email">ID: {row.id}</span>
        </div>
      ),
    },
    { key: 'rol', label: 'Rol' },
    {
      key: 'reseteos',
      label: 'Reseteos',
      exportValue: (row) => row.reseteos,
      render: (row) => (
        <span className="pin-detail__count">
          {row.reseteos}{' '}
          <span className={row.variacion >= 0 ? 'pin-detail__variation--up' : 'pin-detail__variation--down'}>
            {row.variacion >= 0 ? '+' : ''}
            {row.variacion}%
          </span>
        </span>
      ),
    },
    {
      key: 'estado',
      label: 'Estado',
      render: (row) => (
        <span className={`status-pill ${row.estado === 'ACTIVO' ? 'status-pill--active' : 'status-pill--blocked'}`}>
          {row.estado}
        </span>
      ),
    },
    {
      key: 'acciones',
      label: 'Acciones',
      exportValue: () => '',
      render: () => (
        <button type="button" className="pin-detail__link" title="Próximamente">
          Ver Detalle
        </button>
      ),
    },
  ];

  return (
    <DataTable
      title="Detalle de Agentes"
      columns={columns}
      rows={agents}
      pageSize={4}
      exportFilename="reseteos-de-pin"
    />
  );
}

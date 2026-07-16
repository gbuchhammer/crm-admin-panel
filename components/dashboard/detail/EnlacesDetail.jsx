'use client';

import { useEffect, useState } from 'react';
import { getLinkAgents } from '../../../lib/mockDashboard';
import DataTable from '../DataTable';

export default function EnlacesDetail({ period }) {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getLinkAgents(period).then((res) => {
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
    { key: 'nombre', label: 'Agente' },
    { key: 'rol', label: 'Rol' },
    { key: 'enlaces', label: 'Enlaces Generados' },
    {
      key: 'estado',
      label: 'Estado',
      render: (row) => (
        <span className={`status-pill ${row.estado === 'ACTIVO' ? 'status-pill--active' : 'status-pill--blocked'}`}>
          {row.estado}
        </span>
      ),
    },
  ];

  return (
    <DataTable
      title="Detalle de Operaciones"
      subtitle="Resumen de enlaces de validación por agente."
      columns={columns}
      rows={agents}
      pageSize={5}
      exportFilename="enlaces-de-validacion"
    />
  );
}

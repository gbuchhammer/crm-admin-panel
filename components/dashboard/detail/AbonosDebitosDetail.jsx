'use client';

import { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, Eye } from 'lucide-react';
import { getMoneyTotals, getMoneyAgents } from '../../../lib/mockDashboard';
import { formatCurrency } from '../../../lib/format';
import DataTable from '../DataTable';

export default function AbonosDebitosDetail({ period }) {
  const [totals, setTotals] = useState(null);
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([getMoneyTotals(period), getMoneyAgents(period)]).then(([t, ags]) => {
      if (!active) return;
      setTotals(t);
      setAgents(ags);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [period]);

  if (loading || !totals) return <p className="detail-loading">Cargando…</p>;

  const columns = [
    { key: 'nombre', label: 'Nombre', render: (row) => (
      <div className="ad-detail__user">
        <span className="ad-detail__user-name">{row.nombre}</span>
        <span className="ad-detail__user-email">{row.correo}</span>
      </div>
    ) },
    { key: 'rol', label: 'Rol' },
    {
      key: 'transacciones',
      label: 'Transacciones (A/D)',
      exportValue: (row) => `${row.transaccionesAbonos} / ${row.transaccionesDebitos}`,
      render: (row) => `${row.transaccionesAbonos} / ${row.transaccionesDebitos}`,
    },
    {
      key: 'montoAbonos',
      label: 'Monto Abonos (S/)',
      render: (row) => `S/ ${formatCurrency(row.montoAbonos)}`,
    },
    {
      key: 'montoDebitos',
      label: 'Monto Débitos (S/)',
      render: (row) => `S/ ${formatCurrency(row.montoDebitos)}`,
    },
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
    <div className="ad-detail">
      <div className="ad-detail__totals">
        <div className="ad-detail__total-card ad-detail__total-card--abono">
          <span className="ad-detail__total-icon">
            <TrendingUp size={18} />
          </span>
          <div>
            <span className="ad-detail__total-label">Monto Total Abonos</span>
            <p className="ad-detail__total-value">S/ {formatCurrency(totals.montoAbonos)}</p>
            <span className="ad-detail__total-sub">{totals.transaccionesAbonos.toLocaleString('es-PE')} transacciones</span>
          </div>
        </div>
        <div className="ad-detail__total-card ad-detail__total-card--debito">
          <span className="ad-detail__total-icon">
            <TrendingDown size={18} />
          </span>
          <div>
            <span className="ad-detail__total-label">Monto Total Débitos</span>
            <p className="ad-detail__total-value">S/ {formatCurrency(totals.montoDebitos)}</p>
            <span className="ad-detail__total-sub">{totals.transaccionesDebitos.toLocaleString('es-PE')} transacciones</span>
          </div>
        </div>
      </div>

      <DataTable
        title="Desglose por Usuario"
        columns={columns}
        rows={agents}
        pageSize={5}
        exportFilename="abonos-debitos"
      />
    </div>
  );
}

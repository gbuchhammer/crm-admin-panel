'use client';

import { useEffect, useMemo, useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { ROLES, TRANSACTION_METRICS, getUsersByRole, getTransactionStats } from '../../lib/mockDashboard';

const LEVELS = [
  { value: 'total', label: 'Total de Transacciones' },
  { value: 'perfil', label: 'Por Perfil' },
  { value: 'usuario', label: 'Por Usuario' },
];

export default function TransactionsChart() {
  const [level, setLevel] = useState('total');
  const [role, setRole] = useState(ROLES[0].value);
  const [userId, setUserId] = useState(getUsersByRole(ROLES[0].value)[0]?.id || '');
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);

  const usersForRole = useMemo(() => getUsersByRole(role), [role]);

  // Al cambiar de perfil en modo "Por Usuario", selecciona el primer usuario de ese perfil
  useEffect(() => {
    if (level === 'usuario' && !usersForRole.some((u) => u.id === userId)) {
      setUserId(usersForRole[0]?.id || '');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role, level]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getTransactionStats({ level, role, userId }).then((res) => {
      if (!active) return;
      setStats(res);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [level, role, userId]);

  const chartData = useMemo(() => {
    if (!stats) return [];
    return TRANSACTION_METRICS.map((m) => ({
      key: m.key,
      label: m.label,
      color: m.color,
      value: stats.totals[m.key],
    }));
  }, [stats]);

  const total = chartData.reduce((acc, d) => acc + d.value, 0);

  const selectedUser = usersForRole.find((u) => u.id === userId);

  return (
    <section className="tx-chart">
      <div className="tx-chart__header">
        <h3>Transacciones por tipo de operación</h3>
        <p>Filtra de forma escalonada: Total de transacciones → Perfil → Usuario.</p>
      </div>

      <div className="tx-chart__filters">
        <div className="tx-chart__level-tabs" role="tablist">
          {LEVELS.map((l) => (
            <button
              key={l.value}
              type="button"
              role="tab"
              aria-selected={level === l.value}
              className={`tx-chart__level-tab ${level === l.value ? 'is-active' : ''}`}
              onClick={() => setLevel(l.value)}
            >
              {l.label}
            </button>
          ))}
        </div>

        {(level === 'perfil' || level === 'usuario') && (
          <select className="select-standalone tx-chart__select" value={role} onChange={(e) => setRole(e.target.value)}>
            {ROLES.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        )}

        {level === 'usuario' && (
          <select
            className="select-standalone tx-chart__select"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          >
            {usersForRole.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name}
              </option>
            ))}
          </select>
        )}
      </div>

      <p className="tx-chart__scope">
        {level === 'total' && 'Mostrando el total de transacciones de todos los usuarios.'}
        {level === 'perfil' &&
          `Mostrando el total de transacciones del perfil ${ROLES.find((r) => r.value === role)?.label} (${usersForRole.length} usuarios).`}
        {level === 'usuario' && selectedUser && `Mostrando las transacciones de ${selectedUser.name}.`}
      </p>

      {loading ? (
        <p className="tx-chart__loading">Cargando…</p>
      ) : total === 0 ? (
        <p className="tx-chart__loading">Sin transacciones registradas para este filtro.</p>
      ) : (
        <div className="tx-chart__body">
          <div className="tx-chart__donut">
            <ResponsiveContainer width={170} height={170}>
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="label"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  stroke="none"
                >
                  {chartData.map((entry) => (
                    <Cell key={entry.key} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name) => [`${value} transacciones`, name]}
                  contentStyle={{ fontSize: 12, borderRadius: 8 }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="tx-chart__center">
              <span className="tx-chart__center-value">{total}</span>
              <span className="tx-chart__center-label">total</span>
            </div>
          </div>

          <ul className="tx-chart__legend">
            {chartData.map((entry) => (
              <li key={entry.key}>
                <span className="tx-chart__dot" style={{ background: entry.color }} />
                <span className="tx-chart__legend-label">{entry.label}</span>
                <span className="tx-chart__legend-value">
                  {entry.value} ({total > 0 ? Math.round((entry.value / total) * 100) : 0}%)
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

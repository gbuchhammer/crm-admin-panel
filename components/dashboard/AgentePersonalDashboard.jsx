'use client';

import { useEffect, useState } from 'react';
import { Users, Ban, Link2, Wallet, CheckCircle2, Clock } from 'lucide-react';
import {
  getAgentePersonalSummary,
  getAgenteActividadReciente,
  getAgenteLimiteDiario,
  getAgenteDistribucion,
} from '../../lib/mockDashboard';
import { formatCurrency } from '../../lib/format';

export default function AgentePersonalDashboard({ name }) {
  const [summary, setSummary] = useState(null);
  const [actividad, setActividad] = useState([]);
  const [limite, setLimite] = useState(null);
  const [distribucion, setDistribucion] = useState([]);

  useEffect(() => {
    let active = true;
    Promise.all([
      getAgentePersonalSummary(),
      getAgenteActividadReciente(),
      getAgenteLimiteDiario(),
      getAgenteDistribucion(),
    ]).then(([s, a, l, d]) => {
      if (!active) return;
      setSummary(s);
      setActividad(a);
      setLimite(l);
      setDistribucion(d);
    });
    return () => {
      active = false;
    };
  }, []);

  if (!summary || !limite) return <p className="detail-loading">Cargando…</p>;

  const abonosPct = Math.min(100, Math.round((limite.abonosAcum / limite.abonosLimite) * 100));
  const debitosPct = Math.min(100, Math.round((limite.debitosAcum / limite.debitosLimite) * 100));

  return (
    <div className="dashboard dashboard--agente">
      <div className="dashboard__welcome">
        <h2>Hola, {name} 👋</h2>
        <p>Este es un resumen de tus operaciones personales realizadas hoy.</p>
      </div>

      <div className="agente-cards">
        <div className="agente-card">
          <span className="agente-card__icon agente-card__icon--primary">
            <Users size={18} />
          </span>
          <p className="agente-card__value">{summary.clientesAtendidos}</p>
          <p className="agente-card__label">Mis Clientes Atendidos</p>
        </div>
        <div className="agente-card">
          <span className="agente-card__icon agente-card__icon--danger">
            <Ban size={18} />
          </span>
          <p className="agente-card__value">{summary.bloqueos}</p>
          <p className="agente-card__label">Bloqueos Realizados</p>
        </div>
        <div className="agente-card">
          <span className="agente-card__icon agente-card__icon--accent">
            <Link2 size={18} />
          </span>
          <p className="agente-card__value">{summary.enlaces}</p>
          <p className="agente-card__label">Enlaces Generados</p>
        </div>
        <div className="agente-card agente-card--money">
          <span className="agente-card__icon agente-card__icon--primary">
            <Wallet size={18} />
          </span>
          <div className="agente-card__money-row">
            <span>ABONOS</span>
            <strong className="agente-card__money--up">S/ {formatCurrency(summary.abonos)}</strong>
          </div>
          <div className="agente-card__money-row">
            <span>DÉBITOS</span>
            <strong className="agente-card__money--down">S/ {formatCurrency(summary.debitos)}</strong>
          </div>
        </div>
      </div>

      <div className="agente-grid">
        <section className="card agente-activity">
          <header className="agente-activity__header">
            <h3>Mi Actividad Reciente</h3>
            <p>Mostrando transacciones procesadas por ti hoy</p>
          </header>
          <table className="agente-activity__table">
            <thead>
              <tr>
                <th>Hora</th>
                <th>Operación</th>
                <th>Cliente</th>
                <th>Monto/Resultado</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {actividad.map((a) => (
                <tr key={a.id}>
                  <td>{a.hora}</td>
                  <td>{a.operacion}</td>
                  <td>{a.cliente}</td>
                  <td className={a.monto < 0 ? 'saldo-tab__monto--negativo' : a.monto > 0 ? 'saldo-tab__monto--positivo' : ''}>
                    {a.monto !== undefined ? `S/ ${formatCurrency(Math.abs(a.monto))}` : a.resultado}
                  </td>
                  <td>
                    <CheckCircle2 size={16} className="saldo-tab__estado-ok" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button type="button" className="agente-activity__link" title="Próximamente">
            Ver todo el historial
          </button>
        </section>

        <div className="agente-side">
          <section className="agente-limit">
            <h3>Límite Diario</h3>
            <p>Seguimiento de límites operativos diarios.</p>

            <div className="agente-limit__row">
              <div className="agente-limit__labels">
                <span>ABONOS ACUMULADOS</span>
                <span>S/ {formatCurrency(limite.abonosAcum)}</span>
              </div>
              <div className="agente-limit__bar">
                <span style={{ width: `${abonosPct}%` }} />
              </div>
              <span className="agente-limit__cap">Límite: S/ {formatCurrency(limite.abonosLimite)}</span>
            </div>

            <div className="agente-limit__row">
              <div className="agente-limit__labels">
                <span>DÉBITOS ACUMULADOS</span>
                <span>S/ {formatCurrency(limite.debitosAcum)}</span>
              </div>
              <div className="agente-limit__bar agente-limit__bar--debito">
                <span style={{ width: `${debitosPct}%` }} />
              </div>
              <span className="agente-limit__cap">Límite: S/ {formatCurrency(limite.debitosLimite)}</span>
            </div>
          </section>

          <section className="card agente-distribution">
            <h4>
              <Clock size={13} /> DISTRIBUCIÓN DE HOY
            </h4>
            {distribucion.map((d) => (
              <div key={d.label} className="agente-distribution__row">
                <div className="agente-distribution__labels">
                  <span>{d.label}</span>
                  <span>{d.pct}%</span>
                </div>
                <div className="agente-distribution__bar">
                  <span style={{ width: `${d.pct}%`, background: d.color }} />
                </div>
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useMemo, useState } from 'react';
import { Download, Filter, ChevronLeft, ChevronRight, Mail, CheckCircle2 } from 'lucide-react';
import { formatCurrency, formatDate } from '../../../lib/format';
import { sendAccountStatement } from '../../../lib/mockApi';
import ConfirmModal from '../../common/ConfirmModal';

const PAGE_SIZE = 3;

const TIPO_STYLES = {
  ENVIO: 'badge--envio',
  RECEPCION: 'badge--recepcion',
  RECARGA: 'badge--recarga',
};

export default function SaldoMovimientosTab({ data }) {
  const [desde, setDesde] = useState('');
  const [hasta, setHasta] = useState('');
  const [page, setPage] = useState(1);
  const [downloading, setDownloading] = useState(false);

  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const filtered = useMemo(() => {
    return data.movimientos.filter((m) => {
      if (desde && m.fechaISO < desde) return false;
      if (hasta && m.fechaISO > hasta) return false;
      return true;
    });
  }, [data.movimientos, desde, hasta]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleDownload = async () => {
    setDownloading(true);
    await new Promise((r) => setTimeout(r, 900));
    setDownloading(false);
  };

  const handleConfirmSendEmail = async () => {
    setSendingEmail(true);
    await sendAccountStatement({ documento: data.dni, correo: data.correo });
    setSendingEmail(false);
    setEmailModalOpen(false);
    setEmailSent(true);
    setTimeout(() => setEmailSent(false), 2500);
  };

  return (
    <div className="saldo-tab">
      <div className="saldo-tab__balance-row">
        <div>
          <span className="field-label">Saldo Disponible</span>
          <p className="saldo-tab__balance">S/ {formatCurrency(data.saldo)}</p>
        </div>
        <div className="saldo-tab__balance-actions">
          <button type="button" className="btn btn--ghost" onClick={handleDownload} disabled={downloading}>
            <Download size={15} />
            {downloading ? 'Generando…' : 'PDF Estado de Cuenta'}
          </button>
          <button type="button" className="btn btn--ghost" onClick={() => setEmailModalOpen(true)}>
            <Mail size={15} />
            Enviar a Correo
          </button>
        </div>
      </div>

      {emailSent && (
        <p className="saldo-tab__email-sent">
          <CheckCircle2 size={14} />
          Estado de cuenta enviado a {data.correo}
        </p>
      )}

      <div className="saldo-tab__movs-header">
        <h3>Últimos Movimientos</h3>
        <div className="saldo-tab__filters">
          <input
            type="date"
            value={desde}
            onChange={(e) => {
              setDesde(e.target.value);
              setPage(1);
            }}
          />
          <input
            type="date"
            value={hasta}
            onChange={(e) => {
              setHasta(e.target.value);
              setPage(1);
            }}
          />
          <button
            type="button"
            className="saldo-tab__filter-btn"
            onClick={() => {
              setDesde('');
              setHasta('');
              setPage(1);
            }}
            title="Limpiar filtro"
          >
            <Filter size={15} />
          </button>
        </div>
      </div>

      <div className="saldo-tab__table-wrap">
        <table className="saldo-tab__table">
          <thead>
            <tr>
              <th>Fecha/Hora</th>
              <th>Tipo</th>
              <th>Concepto</th>
              <th>Destino/Origen</th>
              <th>Nro. Operación</th>
              <th>Monto</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {pageItems.length === 0 && (
              <tr>
                <td colSpan={7} className="saldo-tab__empty">
                  No hay movimientos en el rango seleccionado.
                </td>
              </tr>
            )}
            {pageItems.map((m) => (
              <tr key={m.id}>
                <td>
                  {formatDate(m.fechaISO)}
                  <span className="saldo-tab__hora">{m.hora}</span>
                </td>
                <td>
                  <span className={`badge ${TIPO_STYLES[m.tipo]}`}>{m.tipo}</span>
                </td>
                <td>{m.concepto}</td>
                <td>{m.contraparte}</td>
                <td>{m.operacion}</td>
                <td className={m.monto >= 0 ? 'saldo-tab__monto--positivo' : 'saldo-tab__monto--negativo'}>
                  {m.monto >= 0 ? '+' : '-'} S/ {formatCurrency(Math.abs(m.monto))}
                </td>
                <td>
                  <CheckCircle2 size={16} className="saldo-tab__estado-ok" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="saldo-tab__pagination">
        <span>
          Mostrando {filtered.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1}-
          {Math.min(safePage * PAGE_SIZE, filtered.length)} de {data.totalMovimientos} movimientos
        </span>
        <div className="saldo-tab__pagination-controls">
          <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={safePage === 1}>
            <ChevronLeft size={15} />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              className={n === safePage ? 'is-active' : ''}
              onClick={() => setPage(n)}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={safePage === totalPages}
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>

      <ConfirmModal
        open={emailModalOpen}
        title="Enviar estado de cuenta"
        message={`¿Está seguro de enviar el estado de cuenta al correo ${data.correo}?`}
        confirmLabel="Sí, enviar"
        confirming={sendingEmail}
        onConfirm={handleConfirmSendEmail}
        onCancel={() => setEmailModalOpen(false)}
      />
    </div>
  );
}

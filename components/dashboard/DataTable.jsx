'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, FileSpreadsheet } from 'lucide-react';
import { exportToCsv } from '../../lib/exportCsv';

export default function DataTable({ title, subtitle, columns, rows, pageSize = 5, exportFilename }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageRows = rows.slice((safePage - 1) * pageSize, safePage * pageSize);

  const handleExport = () => {
    const headers = columns.map((c) => c.label);
    const data = rows.map((row) => columns.map((c) => (c.exportValue ? c.exportValue(row) : row[c.key])));
    exportToCsv(exportFilename || 'reporte', headers, data);
  };

  return (
    <section className="card data-table-card">
      <header className="data-table__header">
        <div>
          <h3>{title}</h3>
          {subtitle && <p>{subtitle}</p>}
        </div>
        <button type="button" className="btn btn--ghost" onClick={handleExport}>
          <FileSpreadsheet size={15} />
          Exportar Excel
        </button>
      </header>

      <div className="data-table__wrap">
        <table>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key}>{c.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageRows.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="data-table__empty">
                  Sin registros para este período.
                </td>
              </tr>
            )}
            {pageRows.map((row) => (
              <tr key={row.id}>
                {columns.map((c) => (
                  <td key={c.key}>{c.render ? c.render(row) : row[c.key]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="data-table__pagination">
        <span>
          Mostrando {rows.length === 0 ? 0 : (safePage - 1) * pageSize + 1}-
          {Math.min(safePage * pageSize, rows.length)} de {rows.length}
        </span>
        <div className="data-table__pagination-controls">
          <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={safePage === 1}>
            <ChevronLeft size={15} />
          </button>
          <span className="data-table__page-indicator">
            Página {safePage} de {totalPages}
          </span>
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={safePage === totalPages}
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}

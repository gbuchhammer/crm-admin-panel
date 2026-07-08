'use client';

import { Plus, Minus, CheckCircle2 } from 'lucide-react';
import { ABONO_CASUISTICAS, DEBITO_CASUISTICAS, processAbono, processDebito } from '../../../lib/mockApi';

function MoneyForm({
  kind,
  title,
  tag,
  casuisticas,
  form,
  onChange,
  onSubmit,
  submitLabel,
  submittingLabel,
  buttonClass,
}) {
  const valid = form.monto && Number(form.monto) > 0 && form.numeroReclamo.trim() && form.fechaIncidencia;

  return (
    <form
      className={`money-form money-form--${kind}`}
      onSubmit={(e) => {
        e.preventDefault();
        if (valid) onSubmit();
      }}
    >
      <div className="money-form__title-row">
        {kind === 'abono' ? <Plus size={15} /> : <Minus size={15} />}
        <h3>{title}</h3>
        <span className={`badge ${kind === 'abono' ? 'badge--incremento' : 'badge--descuento'}`}>{tag}</span>
      </div>

      <label className="field-label">Monto (S/)</label>
      <input
        type="number"
        min="0"
        step="0.01"
        placeholder="0.00"
        value={form.monto}
        onChange={(e) => onChange({ monto: e.target.value })}
        className="money-form__input"
      />

      <label className="field-label">Número de Reclamo</label>
      <input
        type="text"
        placeholder={kind === 'abono' ? 'Ej. REC-2023-001' : 'Ej. REC-2023-002'}
        value={form.numeroReclamo}
        onChange={(e) => onChange({ numeroReclamo: e.target.value })}
        className="money-form__input"
      />

      <label className="field-label">Fecha de Incidencia</label>
      <input
        type="date"
        value={form.fechaIncidencia}
        onChange={(e) => onChange({ fechaIncidencia: e.target.value })}
        className="money-form__input"
      />

      <label className="field-label">Casuística</label>
      <select
        className="select-standalone money-form__input"
        value={form.casuistica}
        onChange={(e) => onChange({ casuistica: e.target.value })}
      >
        {casuisticas.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <label className="field-label">Comentarios</label>
      <textarea
        className="textarea-standalone money-form__input"
        rows={3}
        placeholder="Detalles de la operación…"
        value={form.comentarios}
        onChange={(e) => onChange({ comentarios: e.target.value })}
      />

      {form.lastResult && (
        <p className="money-form__success">
          <CheckCircle2 size={14} />
          Operación registrada con folio <strong>{form.lastResult.folio}</strong>
        </p>
      )}

      <button type="submit" className={`btn ${buttonClass} money-form__submit`} disabled={!valid || form.submitting}>
        {form.submitting ? submittingLabel : submitLabel}
      </button>
    </form>
  );
}

export default function AbonosDebitosTab({ tab, onPatchTab }) {
  const { data, abono, debito } = tab;

  const patchAbono = (p) => onPatchTab({ abono: { ...abono, ...p } });
  const patchDebito = (p) => onPatchTab({ debito: { ...debito, ...p } });

  const submitAbono = async () => {
    patchAbono({ submitting: true });
    const result = await processAbono({ documento: data.dni, ...abono });
    patchAbono({ submitting: false, lastResult: result });
  };

  const submitDebito = async () => {
    patchDebito({ submitting: true });
    const result = await processDebito({ documento: data.dni, ...debito });
    patchDebito({ submitting: false, lastResult: result });
  };

  return (
    <div className="abonos-tab">
      <MoneyForm
        kind="abono"
        title="Abono (Crédito)"
        tag="Incremento"
        casuisticas={ABONO_CASUISTICAS}
        form={abono}
        onChange={patchAbono}
        onSubmit={submitAbono}
        submitLabel="Procesar Abono"
        submittingLabel="Procesando…"
        buttonClass="btn--accent"
      />
      <MoneyForm
        kind="debito"
        title="Débito (Cargo)"
        tag="Descuento"
        casuisticas={DEBITO_CASUISTICAS}
        form={debito}
        onChange={patchDebito}
        onSubmit={submitDebito}
        submitLabel="Procesar Débito"
        submittingLabel="Procesando…"
        buttonClass="btn--danger"
      />
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { ArrowUp, ArrowDown, Filter, History, PencilLine, Save, Info } from 'lucide-react';
import {
  ABONO_PROFILES,
  getAbonoLimits,
  getAbonoLimitsHistory,
  updateAbonoLimits,
} from '../../lib/mockApi';

const FIELDS_ABONO = [
  { key: 'abonoUnitario', label: 'Abono unitario' },
  { key: 'abonoYaperoDia', label: 'Abono por yapero en el día' },
  { key: 'abonoTotalDia', label: 'Abono Total máximo por día' },
];

const FIELDS_DEBITO = [
  { key: 'debitoUnitario', label: 'Débito unitario' },
  { key: 'debitoYaperoDia', label: 'Débito por yapero en el día' },
  { key: 'debitoTotalDia', label: 'Débito Total máximo por día' },
];

export default function LimitesAbonoPanel({ canEdit }) {
  const [selected, setSelected] = useState(ABONO_PROFILES[0].code);
  const [savedLimits, setSavedLimits] = useState(null);
  const [form, setForm] = useState(null);
  const [history, setHistory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successNote, setSuccessNote] = useState(false);

  const profile = ABONO_PROFILES.find((p) => p.code === selected);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setSuccessNote(false);
    Promise.all([getAbonoLimits(selected), getAbonoLimitsHistory(selected)]).then(([limits, hist]) => {
      if (!active) return;
      setSavedLimits(limits);
      setForm(limits);
      setHistory(hist);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [selected]);

  if (loading || !form) {
    return (
      <div className="config-panel">
        <p className="config-panel__loading">Cargando límites…</p>
      </div>
    );
  }

  const hasChanges = JSON.stringify(form) !== JSON.stringify(savedLimits);

  const patchField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleCancel = () => setForm(savedLimits);

  const handleSave = async () => {
    setSaving(true);
    const result = await updateAbonoLimits(selected, form);
    setSaving(false);
    setSavedLimits(result.limits);
    const newHistory = await getAbonoLimitsHistory(selected);
    setHistory(newHistory);
    setSuccessNote(true);
    setTimeout(() => setSuccessNote(false), 2200);
  };

  return (
    <div className="limites-abono">
      <aside className="limites-abono__profiles">
        <div className="limites-abono__profiles-header">
          <span>Perfiles Disponibles</span>
          <Filter size={14} />
        </div>
        <ul>
          {ABONO_PROFILES.map((p) => (
            <li key={p.code}>
              <button
                type="button"
                className={`limites-abono__profile-item ${selected === p.code ? 'is-active' : ''}`}
                onClick={() => setSelected(p.code)}
              >
                <span className="limites-abono__profile-code">{p.code}</span>
                <span className="limites-abono__profile-desc">{p.description}</span>
              </button>
            </li>
          ))}
        </ul>

        {history && (
          <div className="limites-abono__history">
            <strong>Historial de Cambios</strong>
            <p>
              Última modificación realizada el {history.fecha} por {history.usuario}.
            </p>
            <button type="button" className="limites-abono__history-link" title="Próximamente">
              <History size={13} />
              Ver registros completos
            </button>
          </div>
        )}
      </aside>

      <section className="limites-abono__editor">
        <div className="limites-abono__editor-title">
          <span className="limites-abono__editor-icon">
            <PencilLine size={16} />
          </span>
          <div>
            <h3>Editando Límites: {selected}</h3>
            <p>Ajuste los valores máximos permitidos para el perfil de {profile.description}.</p>
          </div>
        </div>

        <div className="limites-abono__section">
          <h4 className="limites-abono__section-title limites-abono__section-title--up">
            <ArrowUp size={14} />
            Abonos - Montos máximos
          </h4>
          <div className="limites-abono__fields">
            {FIELDS_ABONO.map(({ key, label }) => (
              <div key={key}>
                <label className="field-label">{label}</label>
                <div className="limites-abono__input">
                  <span>S/</span>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={form[key]}
                    disabled={!canEdit}
                    onChange={(e) => patchField(key, e.target.value)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="limites-abono__section">
          <h4 className="limites-abono__section-title limites-abono__section-title--down">
            <ArrowDown size={14} />
            Débitos - Montos máximos
          </h4>
          <div className="limites-abono__fields">
            {FIELDS_DEBITO.map(({ key, label }) => (
              <div key={key}>
                <label className="field-label">{label}</label>
                <div className="limites-abono__input">
                  <span>S/</span>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={form[key]}
                    disabled={!canEdit}
                    onChange={(e) => patchField(key, e.target.value)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="limites-abono__note">
          <Info size={14} />
          <p>
            Estos cambios afectarán a todos los usuarios asignados al perfil <strong>{selected}</strong>{' '}
            de manera inmediata tras la confirmación. Asegúrese de que los montos cumplan con la
            política de seguridad vigente.
          </p>
        </div>

        {successNote && <p className="config-panel__success">Límites actualizados correctamente.</p>}

        <div className="config-panel__footer">
          <button type="button" className="btn btn--ghost" onClick={handleCancel} disabled={!canEdit || !hasChanges || saving}>
            Cancelar
          </button>
          <button type="button" className="btn btn--accent" onClick={handleSave} disabled={!canEdit || !hasChanges || saving}>
            <Save size={15} />
            {saving ? 'Guardando…' : 'Guardar Cambios'}
          </button>
        </div>
      </section>
    </div>
  );
}

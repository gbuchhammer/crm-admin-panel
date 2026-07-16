'use client';

import { useState } from 'react';
import { CheckCircle2, Save, Check } from 'lucide-react';
import { initials } from '../../lib/format';
import { updateEmail } from '../../lib/mockApi';

export default function ClientInfoCard({ data, email, onEmailChange, onEmailSaved }) {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const isBlocked = data.estado === 'BLOQUEADO';
  const emailChanged = email !== data.correo;

  const handleSave = async () => {
    setSaving(true);
    await updateEmail({ documento: data.dni, correo: email });
    setSaving(false);
    setSaved(true);
    onEmailSaved(email);
    setTimeout(() => setSaved(false), 1800);
  };

  return (
    <section className="card client-info-card">
      <div className="card__body">
        <div className="client-info-card__head">
          <span className="client-info-card__avatar">{initials(data.nombre)}</span>
          <div className="client-info-card__name-block">
            <span className="client-info-card__name">{data.nombre}</span>
            <span className={`status-pill client-info-card__status ${isBlocked ? 'status-pill--blocked' : 'status-pill--active'}`}>
              {isBlocked ? 'Bloqueado' : 'Activo'}
            </span>
          </div>
        </div>
        <p className="client-info-card__dni">
          DNI: {data.dni}
          {data.complemento ? ` (Compl. ${data.complemento})` : ''}
        </p>

        <div className="client-info-card__section">
          <span className="field-label">Celular Vinculado</span>
          <p className="client-info-card__value">
            {data.celular}
            <CheckCircle2 size={15} className="client-info-card__verified" />
          </p>
        </div>

        <div className="client-info-card__section">
          <label className="field-label" htmlFor="correo-cliente">
            Correo Electrónico
          </label>
          <div className="client-info-card__email-row">
            <input
              id="correo-cliente"
              type="email"
              value={email}
              onChange={(e) => onEmailChange(e.target.value)}
            />
            <button
              type="button"
              className="client-info-card__save-btn"
              onClick={handleSave}
              disabled={!emailChanged || saving}
              title="Guardar correo"
            >
              {saved ? <Check size={15} /> : <Save size={15} />}
            </button>
          </div>
          {saved && <span className="client-info-card__saved-note">Correo actualizado</span>}
        </div>

        <div className="client-info-card__footer">
          <div>
            <span className="field-label">Fecha Alta</span>
            <p className="client-info-card__value">{data.fechaAlta}</p>
          </div>
          <div>
            <span className="field-label">Nivel Cuenta</span>
            <p className="client-info-card__value">{data.nivelCuenta}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

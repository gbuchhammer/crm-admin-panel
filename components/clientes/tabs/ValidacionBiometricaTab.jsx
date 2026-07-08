'use client';

import { useState } from 'react';
import { Link2, Copy, Check, Clock, ShieldCheck, ShieldX, History } from 'lucide-react';
import { generateBiometricLink, verifyBiometricLink } from '../../../lib/mockApi';

const STATUS_META = {
  pending: { label: 'Pendiente', icon: Clock, className: 'biometria-tab__status--pending', sub: 'Esperando acción del cliente' },
  success: { label: 'Exitosa', icon: ShieldCheck, className: 'biometria-tab__status--success', sub: 'Validación completada' },
  failed: { label: 'Fallida', icon: ShieldX, className: 'biometria-tab__status--failed', sub: 'El cliente no completó la validación' },
};

export default function ValidacionBiometricaTab({ tab, onPatchTab }) {
  const { data, biometric } = tab;
  const [copied, setCopied] = useState(false);

  const patch = (p) => onPatchTab({ biometric: { ...biometric, ...p } });

  const handleGenerate = async () => {
    patch({ generating: true, status: null, match: null });
    const result = await generateBiometricLink({ documento: data.dni });
    patch({ generating: false, link: result.url, status: 'pending' });
  };

  const handleVerify = async () => {
    patch({ verifying: true, status: 'pending' });
    const result = await verifyBiometricLink({ url: biometric.link });
    patch({ verifying: false, status: result.status, match: result.match ?? null });
  };

  const handleCopy = async () => {
    if (!biometric.link) return;
    try {
      await navigator.clipboard.writeText(biometric.link);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Sin permisos de portapapeles: se ignora silenciosamente
    }
  };

  const currentMeta = biometric.status ? STATUS_META[biometric.status] : null;

  return (
    <div className="biometria-tab">
      <p className="biometria-tab__desc">
        Genera un enlace para que el cliente realice la validación biométrica facial. El enlace
        tiene una vigencia de 15 minutos.
      </p>

      <div className="biometria-tab__link-row">
        <div className="biometria-tab__link-field">
          <label className="field-label" htmlFor="enlace-validacion">
            Enlace de Validación
          </label>
          <div className="input-with-icon">
            <span className="input-with-icon__icon">
              <Link2 size={16} />
            </span>
            <input
              id="enlace-validacion"
              type="text"
              readOnly
              value={biometric.link || ''}
              placeholder="Aún no se generó un enlace"
            />
            <button type="button" className="btn btn--ghost" onClick={handleCopy} disabled={!biometric.link}>
              {copied ? <Check size={15} /> : <Copy size={15} />}
            </button>
          </div>
        </div>
        <button type="button" className="btn btn--accent" onClick={handleGenerate} disabled={biometric.generating}>
          <Link2 size={15} />
          {biometric.generating ? 'Generando…' : 'Generar Link'}
        </button>
      </div>

      {biometric.link && (
        <button
          type="button"
          className="btn btn--ghost biometria-tab__verify-btn"
          onClick={handleVerify}
          disabled={biometric.verifying}
        >
          {biometric.verifying ? 'Verificando…' : 'Verificar validación del cliente'}
        </button>
      )}

      <div className="biometria-tab__boxes">
        <div className="biometria-tab__box">
          <span className="field-label">Estado de Validación</span>
          {currentMeta ? (
            <p className={`biometria-tab__status ${currentMeta.className}`}>
              <currentMeta.icon size={15} />
              {currentMeta.label}
              {biometric.match ? ` (${biometric.match}% match)` : ''}
            </p>
          ) : (
            <p className="biometria-tab__status">— Sin enlace generado</p>
          )}
          <span className="biometria-tab__box-sub">
            {currentMeta ? currentMeta.sub : 'Genera un enlace para iniciar la validación'}
          </span>
        </div>

        <div className="biometria-tab__box">
          <span className="field-label">
            {data.biometriaAnterior ? `Validación Anterior (${data.biometriaAnterior.fecha})` : 'Validación Anterior'}
          </span>
          {data.biometriaAnterior ? (
            <>
              <p className="biometria-tab__status biometria-tab__status--success">
                <ShieldCheck size={15} />
                {data.biometriaAnterior.resultado} ({data.biometriaAnterior.match}% match)
              </p>
              <button type="button" className="biometria-tab__history-link" title="Próximamente">
                <History size={13} />
                Ver registro histórico
              </button>
            </>
          ) : (
            <span className="biometria-tab__box-sub">Sin registros previos para este cliente</span>
          )}
        </div>
      </div>
    </div>
  );
}

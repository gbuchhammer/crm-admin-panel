'use client';

import { AlertTriangle, RefreshCw, CheckCircle2 } from 'lucide-react';
import { executeResetPin } from '../../../lib/mockApi';

export default function ReseteoPinTab({ tab, onPatchTab }) {
  const { data, pin } = tab;
  const device = data.device;

  const patch = (p) => onPatchTab({ pin: { ...pin, ...p } });

  const handleExecute = async () => {
    patch({ executing: true });
    const result = await executeResetPin({ documento: data.dni });
    patch({ executing: false, confirming: false, lastResult: result });
  };

  return (
    <div className="pin-tab">
      <div className="pin-tab__panel">
        <h3 className="pin-tab__title">
          <span className="pin-tab__title-icon" aria-hidden="true">
            123
          </span>
          Reseteo de PIN de Seguridad
        </h3>

        <div className="pin-tab__grid">
          <div className="pin-tab__field">
            <span className="ro-field__label">Device ID</span>
            <span className="ro-field__value">{device.deviceId}</span>
          </div>
          <div className="pin-tab__field">
            <span className="ro-field__label">Estado de Dispositivo</span>
            <span className={`status-pill ${device.estado === 'Activo' ? 'status-pill--active' : 'status-pill--blocked'}`}>
              {device.estado}
            </span>
          </div>
          <div className="pin-tab__field">
            <span className="ro-field__label">Fecha de Activación</span>
            <span className="ro-field__value">{device.fechaActivacion}</span>
          </div>
          <div className="pin-tab__field">
            <span className="ro-field__label">Sistema Operativo</span>
            <span className="ro-field__value">{device.so}</span>
          </div>
        </div>

        {pin.lastResult ? (
          <p className="pin-tab__success">
            <CheckCircle2 size={15} />
            Reseteo ejecutado correctamente. El cliente recibió un código temporal vía SMS.
          </p>
        ) : (
          <div className="pin-tab__box">
            <strong>Ejecutar Reseteo de PIN</strong>
            <p>
              El cliente recibirá un código temporal vía SMS para configurar su nuevo PIN. Esta
              acción cerrará la sesión actual del dispositivo.
            </p>

            {!pin.confirming ? (
              <button type="button" className="btn btn--accent" onClick={() => patch({ confirming: true })}>
                <RefreshCw size={15} />
                Ejecutar Reseteo
              </button>
            ) : (
              <div className="block-confirm">
                <p>
                  <AlertTriangle size={14} />
                  ¿Confirmas el reseteo de PIN? Se cerrará la sesión activa del dispositivo del
                  cliente.
                </p>
                <div className="block-confirm__actions">
                  <button
                    type="button"
                    className="btn btn--ghost"
                    onClick={() => patch({ confirming: false })}
                    disabled={pin.executing}
                  >
                    Cancelar
                  </button>
                  <button type="button" className="btn btn--accent" onClick={handleExecute} disabled={pin.executing}>
                    {pin.executing ? 'Ejecutando…' : 'Confirmar reseteo'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

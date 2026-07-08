'use client';

import { useEffect, useState } from 'react';
import { AlertTriangle, MessageCircle } from 'lucide-react';
import { getNotificationChannel, updateNotificationChannel } from '../../lib/mockApi';
import Switch from '../common/Switch';

export default function CanalNotificacionPanel({ canEdit }) {
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(true);
  const [whatsappEnabled, setWhatsappEnabled] = useState(true);
  const [savedValue, setSavedValue] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successNote, setSuccessNote] = useState(false);

  useEffect(() => {
    let active = true;
    getNotificationChannel().then((res) => {
      if (!active) return;
      setWhatsappEnabled(res.whatsappEnabled);
      setSavedValue(res.whatsappEnabled);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    setSaved(whatsappEnabled === savedValue);
  }, [whatsappEnabled, savedValue]);

  const handleCancel = () => setWhatsappEnabled(savedValue);

  const handleSave = async () => {
    setSaving(true);
    const res = await updateNotificationChannel({ whatsappEnabled });
    setSaving(false);
    setSavedValue(res.whatsappEnabled);
    setSuccessNote(true);
    setTimeout(() => setSuccessNote(false), 2200);
  };

  if (loading) return null;

  return (
    <div className="config-panel">
      <h2 className="config-panel__title">Canal de notificación - Reseteo de PIN</h2>
      <p className="config-panel__desc">
        Habilita o deshabilita el envío del OTP de reseteo de PIN vía WhatsApp como canal
        alternativo, asegurando la continuidad del servicio como medida de contingencia. Los
        cambios se aplicarán en tiempo real.
      </p>

      <div className="config-panel__warning">
        <AlertTriangle size={16} />
        <span>Solo perfiles con el rol Administrador de sistemas pueden modificar esta configuración</span>
      </div>

      <div className="config-panel__divider" />

      <div className="notif-row">
        <span className="notif-row__icon">
          <MessageCircle size={18} />
        </span>
        <div className="notif-row__text">
          <span className="notif-row__label">
            WhatsApp
            <span className="badge badge--contingencia">CONTINGENCIA</span>
          </span>
          <span className="notif-row__sub">Envío vía integración WPP al número registrado</span>
        </div>
        <Switch
          checked={whatsappEnabled}
          onChange={setWhatsappEnabled}
          disabled={!canEdit}
          ariaLabel="Activar o desactivar envío por WhatsApp"
        />
      </div>

      {successNote && <p className="config-panel__success">Cambios guardados correctamente.</p>}

      <div className="config-panel__footer">
        <button type="button" className="btn btn--ghost" onClick={handleCancel} disabled={!canEdit || saved || saving}>
          Cancelar
        </button>
        <button
          type="button"
          className="btn btn--accent"
          onClick={handleSave}
          disabled={!canEdit || saved || saving}
        >
          {saving ? 'Guardando…' : 'Guardar Cambios'}
        </button>
      </div>
    </div>
  );
}

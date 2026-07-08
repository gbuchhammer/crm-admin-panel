'use client';

import { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { usePageTitle } from '../../../context/PageTitleContext';
import ConfigSidebar from '../../../components/configuracion/ConfigSidebar';
import CanalNotificacionPanel from '../../../components/configuracion/CanalNotificacionPanel';
import LimitesAbonoPanel from '../../../components/configuracion/LimitesAbonoPanel';
import './configuracion.css';

export default function ConfiguracionPage() {
  usePageTitle('Configuración');
  const { user } = useAuth();
  const canEdit = user?.role === 'administrador';
  const [section, setSection] = useState('canal');

  return (
    <div className="configuracion">
      <ConfigSidebar active={section} onSelect={setSection} />
      <div className="configuracion__content">
        {section === 'canal' && <CanalNotificacionPanel canEdit={canEdit} />}
        {section === 'limites' && <LimitesAbonoPanel canEdit={canEdit} />}
      </div>
    </div>
  );
}

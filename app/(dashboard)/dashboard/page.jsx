'use client';

import { Users, ShieldAlert, Link2, Banknote } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { usePageTitle } from '../../../context/PageTitleContext';
import TransactionsChart from '../../../components/dashboard/TransactionsChart';
import './dashboard.css';

const STATS = [
  { key: 'clientes', label: 'Clientes atendidos hoy', value: '23', icon: Users, tone: 'primary' },
  { key: 'bloqueos', label: 'Bloqueos ejecutados hoy', value: '4', icon: ShieldAlert, tone: 'danger' },
  { key: 'links', label: 'Enlaces de validación generados', value: '11', icon: Link2, tone: 'accent' },
  { key: 'movs', label: 'Abonos/Débitos procesados', value: '7', icon: Banknote, tone: 'primary' },
];

export default function DashboardPage() {
  usePageTitle('Dashboard');
  const { user } = useAuth();

  return (
    <div className="dashboard">
      <div className="dashboard__welcome">
        <h2>Hola, {user?.name?.split(' ')[0] || 'bienvenido'} 👋</h2>
        <p>
          Este es un resumen de la actividad reciente en YP Admin. Usa el menú "Clientes" para
          buscar y gestionar cuentas.
        </p>
      </div>

      <div className="dashboard__stats">
        {STATS.map(({ key, label, value, icon: Icon, tone }) => (
          <div key={key} className={`dashboard__stat dashboard__stat--${tone}`}>
            <span className="dashboard__stat-icon">
              <Icon size={18} />
            </span>
            <div>
              <p className="dashboard__stat-value">{value}</p>
              <p className="dashboard__stat-label">{label}</p>
            </div>
          </div>
        ))}
      </div>

      <TransactionsChart />

      <div className="dashboard__note">
        <p>
          Los indicadores de este panel son ilustrativos (datos de ejemplo). Cuando el proyecto se
          conecte a un backend real, esta sección puede alimentarse desde tu servicio de reportes.
        </p>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { FileDown } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { usePageTitle } from '../../../context/PageTitleContext';
import PeriodSelector from '../../../components/dashboard/PeriodSelector';
import SummaryCards from '../../../components/dashboard/SummaryCards';
import TransactionsChart from '../../../components/dashboard/TransactionsChart';
import AgentePersonalDashboard from '../../../components/dashboard/AgentePersonalDashboard';
import BloqueosDesbloqueosDetail from '../../../components/dashboard/detail/BloqueosDesbloqueosDetail';
import EnlacesDetail from '../../../components/dashboard/detail/EnlacesDetail';
import AbonosDebitosDetail from '../../../components/dashboard/detail/AbonosDebitosDetail';
import ReseteosPinDetail from '../../../components/dashboard/detail/ReseteosPinDetail';
import { PERIODS, getCardSummary } from '../../../lib/mockDashboard';
import './dashboard.css';

function AdminSupervisorDashboard({ name }) {
  const [period, setPeriod] = useState('hoy');
  const [summary, setSummary] = useState(null);
  const [activeCard, setActiveCard] = useState('clientes');
  const [exporting, setExporting] = useState(false);
  const [exported, setExported] = useState(false);

  useEffect(() => {
    let active = true;
    getCardSummary(period).then((res) => {
      if (!active) return;
      setSummary(res);
    });
    return () => {
      active = false;
    };
  }, [period]);

  const handleExportPdf = async () => {
    setExporting(true);
    setExported(false);
    await new Promise((r) => setTimeout(r, 1100));
    setExporting(false);
    setExported(true);
    setTimeout(() => setExported(false), 2200);
  };

  return (
    <div className="dashboard">
      <div className="dashboard__header-row">
        <div className="dashboard__welcome">
          <h2>Hola, {name} 👋</h2>
          <p>
            Este es un resumen de la actividad reciente en YP Admin. Usa el menú "Clientes" para
            buscar y gestionar cuentas.
          </p>
        </div>
        <div className="dashboard__header-actions">
          <PeriodSelector value={period} options={PERIODS} onChange={setPeriod} />
          <button type="button" className="btn btn--accent" onClick={handleExportPdf} disabled={exporting}>
            <FileDown size={15} />
            {exporting ? 'Generando…' : 'Exportar PDF'}
          </button>
        </div>
      </div>

      {exported && <p className="dashboard__export-note">PDF generado correctamente.</p>}

      {summary && <SummaryCards summary={summary} activeKey={activeCard} onSelect={setActiveCard} />}

      <div className="dashboard__detail">
        {activeCard === 'clientes' && <TransactionsChart />}
        {activeCard === 'bloqueos' && <BloqueosDesbloqueosDetail period={period} />}
        {activeCard === 'enlaces' && <EnlacesDetail period={period} />}
        {activeCard === 'abonos' && <AbonosDebitosDetail period={period} />}
        {activeCard === 'reseteos' && <ReseteosPinDetail period={period} />}
      </div>

      <div className="dashboard__note">
        <p>
          Los indicadores de este panel son ilustrativos (datos de ejemplo). Cuando el proyecto se
          conecte a un backend real, esta sección puede alimentarse desde tu servicio de reportes.
        </p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  usePageTitle('Dashboard');
  const { user } = useAuth();
  const firstName = user?.name?.split(' ')[0] || 'bienvenido';

  if (user?.role === 'agente') {
    return <AgentePersonalDashboard name={firstName} />;
  }

  return <AdminSupervisorDashboard name={firstName} />;
}

// ============================================================
// SIRA — DashboardPage v2
// Dashboard corporativo superior
// ============================================================

import { useRisk } from '@/context/RiskContext';
import { useRiskCalculations } from '@/hooks/useRiskCalculations';
import { KPISection } from '@/components/dashboard/KPISection';
import { ControlKPISection } from '@/components/dashboard/ControlKPISection';
import { RiskByCategory } from '@/components/dashboard/RiskByCategory';
import { RiskByPhase } from '@/components/dashboard/RiskByPhase';
import { RiskByStrategy } from '@/components/dashboard/RiskByStrategy';
import { RiskByZone } from '@/components/dashboard/RiskByZone';
import { TopCriticalRisks } from '@/components/dashboard/TopCriticalRisks';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

/**
 * Página principal del Dashboard.
 */
export function DashboardPage() {
  const { risks, isLoaded } = useRisk();
  const calcs = useRiskCalculations(risks);

  if (!isLoaded) {
    return <LoadingSpinner variant="center" size="lg" label="Cargando resumen del proyecto..." />;
  }

  return (
    <div className="space-y-6">

      {/* ── Sección KPIs Superiores ── */}
      <KPISection kpis={calcs.kpis} />

      <div className="sira-divider" />

      {/* ── Sección KPIs de Controles ── */}
      <ControlKPISection kpis={calcs.controlKpis} />

      <div className="sira-divider" />

      {/* ── Primera Fila: Gráficos de Análisis ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 stagger-children">
        <RiskByZone data={calcs.byZone} total={calcs.kpis.total} />
        <RiskByCategory data={calcs.byCategory} />
      </div>

      {/* ── Segunda Fila: Gráficos Operativos ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 stagger-children">
        <RiskByPhase data={calcs.byPhase} />
        <RiskByStrategy data={calcs.byStrategy} />
      </div>

      <div className="sira-divider" />

      {/* ── Tercera Fila: Tablas y Listados ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 stagger-children">
        <TopCriticalRisks topCritical={calcs.topCritical} />
        <RecentActivity activities={calcs.recentActivity} />
      </div>
    </div>
  );
}

export default DashboardPage;

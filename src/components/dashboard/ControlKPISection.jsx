// ============================================================
// SIRA — ControlKPISection
// 5 cards de KPIs exclusivos de controles
// ============================================================

import { ShieldCheck, Target, Activity, AlertTriangle, Crosshair } from 'lucide-react';
import { KPICard } from '@/components/common/KPICard';
import PropTypes from 'prop-types';

export function ControlKPISection({ kpis }) {
  const cards = [
    {
      title:       'Efectividad Global',
      value:       `${kpis.globalAvgEffectiveness}%`,
      icon:        Crosshair,
      colorClass:  kpis.globalAvgEffectiveness >= 80 ? 'text-primary-400' : kpis.globalAvgEffectiveness >= 60 ? 'text-success-400' : 'text-warning-400',
      bgClass:     kpis.globalAvgEffectiveness >= 80 ? 'bg-primary-500/10' : kpis.globalAvgEffectiveness >= 60 ? 'bg-success-500/10' : 'bg-warning-500/10',
      borderClass: kpis.globalAvgEffectiveness >= 80 ? 'border-primary-500/30' : kpis.globalAvgEffectiveness >= 60 ? 'border-success-500/30' : 'border-warning-500/30',
      subtitle:    'Promedio de efectividad de todos los controles',
      trendLabel:  kpis.globalAvgEffectiveness >= 80 ? 'Excelente' : 'Requiere mejora',
    },
    {
      title:       'Total Controles',
      value:       kpis.totalControls,
      icon:        ShieldCheck,
      colorClass:  'text-slate-200',
      bgClass:     'bg-dark-600/30',
      borderClass: 'border-dark-500/50',
      subtitle:    'Medidas implementadas',
    },
    {
      title:       'Controles Efectivos',
      value:       kpis.effectiveControls,
      icon:        Target,
      colorClass:  'text-success-400',
      bgClass:     'bg-success-500/10',
      borderClass: 'border-success-500/30',
      subtitle:    'Evaluación Óptima o Alta (≥4)',
    },
    {
      title:       'Controles Deficientes',
      value:       kpis.deficientControls,
      icon:        Activity,
      colorClass:  'text-danger-400',
      bgClass:     'bg-danger-500/10',
      borderClass: 'border-danger-500/30',
      subtitle:    'Evaluación Muy Baja o Nula (≤1)',
      trend:       kpis.deficientControls > 0 ? 'down' : 'neutral',
      trendLabel:  kpis.deficientControls > 0 ? 'Revisión urgente' : 'Control adecuado',
    },
    {
      title:       'Sin Controles',
      value:       kpis.risksWithoutControls,
      icon:        AlertTriangle,
      colorClass:  'text-orange-400',
      bgClass:     'bg-orange-500/10',
      borderClass: 'border-orange-500/30',
      subtitle:    'Riesgos desprotegidos',
      trend:       kpis.risksWithoutControls > 0 ? 'down' : 'neutral',
      trendLabel:  kpis.risksWithoutControls > 0 ? 'Alta exposición' : 'Todos protegidos',
    },
  ];

  return (
    <section aria-label="Indicadores de Controles" className="mt-8 pt-8 border-t border-dark-700">
      <div className="flex items-center gap-2 mb-4">
        <ShieldCheck className="w-5 h-5 text-primary-400" />
        <h2 className="text-base font-semibold text-slate-100">Evaluación de Controles</h2>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3 stagger-children">
        {cards.map(card => (
          <KPICard key={card.title} {...card} />
        ))}
      </div>
    </section>
  );
}

ControlKPISection.propTypes = {
  kpis: PropTypes.shape({
    totalControls: PropTypes.number,
    effectiveControls: PropTypes.number,
    deficientControls: PropTypes.number,
    risksWithoutControls: PropTypes.number,
    globalAvgEffectiveness: PropTypes.number,
  }).isRequired,
};

export default ControlKPISection;

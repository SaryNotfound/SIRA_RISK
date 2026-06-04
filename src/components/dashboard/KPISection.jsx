// ============================================================
// SIRA — KPISection v2
// 6 cards ejecutivas con gradientes y micro-indicadores
// ============================================================

import {
  ShieldAlert, Shield, TrendingUp, AlertCircle,
  CheckCircle2, Activity, Eye,
} from 'lucide-react';
import { KPICard } from '@/components/common/KPICard';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

/**
 * Grid de KPI cards ejecutivas.
 * @param {Object} kpis - Contadores derivados del hook
 */
export function KPISection({ kpis }) {
  const cards = [
    {
      title:       'Total Riesgos',
      value:       kpis.total,
      icon:        Shield,
      colorClass:  'text-primary-400',
      bgClass:     'bg-primary-500/10',
      borderClass: 'border-primary-500/30',
      subtitle:    `${kpis.active} activos · ${kpis.tracking} en seguimiento · ${kpis.closed} cerrados`,
    },
    {
      title:       'Riesgos Críticos',
      value:       kpis.critical,
      icon:        ShieldAlert,
      colorClass:  'text-danger-400',
      bgClass:     'bg-danger-500/10',
      borderClass: 'border-danger-500/30',
      subtitle:    'Score ≥ 17 · Escalamiento requerido',
      trend:       kpis.critical > 2 ? 'down' : kpis.critical === 0 ? 'up' : 'neutral',
      trendLabel:  kpis.critical > 0 ? 'Requieren acción urgente' : '✓ Sin riesgos críticos',
    },
    {
      title:       'Riesgos Altos',
      value:       kpis.high,
      icon:        AlertCircle,
      colorClass:  'text-orange-400',
      bgClass:     'bg-orange-500/10',
      borderClass: 'border-orange-500/30',
      subtitle:    'Score 10–16 · Planes activos requeridos',
    },
    {
      title:       'En Seguimiento',
      value:       kpis.tracking,
      icon:        Eye,
      colorClass:  'text-warning-400',
      bgClass:     'bg-warning-500/10',
      borderClass: 'border-warning-500/30',
      subtitle:    'Riesgos bajo monitoreo activo',
      trend:       kpis.tracking > 0 ? 'neutral' : 'up',
      trendLabel:  kpis.tracking > 0 ? `${kpis.tracking} riesgo(s) monitoreados` : 'Sin seguimientos activos',
    },
    {
      title:       'Riesgos Mitigados',
      value:       kpis.mitigated,
      icon:        CheckCircle2,
      colorClass:  'text-success-400',
      bgClass:     'bg-success-500/10',
      borderClass: 'border-success-500/30',
      subtitle:    'Bajo control exitosamente',
      trend:       kpis.mitigated > 0 ? 'up' : 'neutral',
      trendLabel:  kpis.mitigated > 0 ? '¡Gestión efectiva!' : 'Ninguno mitigado aún',
    },
    {
      title:       'Score Promedio',
      value:       `${kpis.avgScore}`,
      icon:        Activity,
      colorClass:  kpis.avgScore >= 17 ? 'text-danger-400' : kpis.avgScore >= 10 ? 'text-orange-400' : kpis.avgScore >= 5 ? 'text-warning-400' : 'text-success-400',
      bgClass:     kpis.avgScore >= 17 ? 'bg-danger-500/10' : kpis.avgScore >= 10 ? 'bg-orange-500/10' : 'bg-warning-500/10',
      borderClass: kpis.avgScore >= 17 ? 'border-danger-500/30' : kpis.avgScore >= 10 ? 'border-orange-500/30' : 'border-warning-500/30',
      subtitle:    `Exposición promedio /25 · ${kpis.total} riesgos`,
      trend:       kpis.avgScore >= 10 ? 'down' : 'up',
      trendLabel:  kpis.avgScore >= 10 ? 'Exposición elevada' : 'Exposición controlada',
    },
  ];

  return (
    <section aria-label="Indicadores clave">
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 stagger-children">
        {cards.map(card => (
          <KPICard key={card.title} {...card} />
        ))}
      </div>
    </section>
  );
}

KPISection.propTypes = {
  kpis: PropTypes.shape({
    total: PropTypes.number, critical: PropTypes.number,
    high: PropTypes.number, moderate: PropTypes.number,
    low: PropTypes.number, mitigated: PropTypes.number,
    active: PropTypes.number, tracking: PropTypes.number,
    closed: PropTypes.number, avgScore: PropTypes.number,
  }).isRequired,
};

export default KPISection;

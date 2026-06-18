// ============================================================
// SIRA — FollowUpTimeline
// Timeline visual de seguimientos de un riesgo
// ============================================================

import { CheckCircle2, Clock, AlertCircle, ShieldCheck } from 'lucide-react';
import { EmptyState } from '@/components/common/EmptyState';
import { formatDate } from '@/utils/formatters';
import PropTypes from 'prop-types';

const STATUS_ICON = {
  'Activo': AlertCircle,
  'En Seguimiento': Clock,
  'Mitigado': CheckCircle2,
  'Cerrado': CheckCircle2,
};

const STATUS_COLOR = {
  'Activo': 'text-primary-400 bg-primary-500/20 border-primary-500/30',
  'En Seguimiento': 'text-warning-400 bg-warning-500/20 border-warning-500/30',
  'Mitigado': 'text-success-400 bg-success-500/20 border-success-500/30',
  'Cerrado': 'text-dark-400 bg-dark-700/40 border-dark-600/30',
};

const STATUS_DOT = {
  'Activo': 'bg-primary-500',
  'En Seguimiento': 'bg-warning-500',
  'Mitigado': 'bg-success-500',
  'Cerrado': 'bg-dark-500',
};

/**
 * Timeline vertical de seguimientos.
 * @param {Array} followUps - Array de seguimientos del riesgo
 * @param {Array} controls - Opcional. Array de controles asociados al riesgo
 */
export function FollowUpTimeline({ followUps, controls = [] }) {
  if (!followUps || followUps.length === 0) {
    return (
      <EmptyState
        icon={Clock}
        title="Sin seguimientos registrados"
        description="Los seguimientos se mostrarán aquí en orden cronológico."
      />
    );
  }

  // Ordenar del más reciente al más antiguo
  const sorted = [...followUps].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="space-y-0" role="list" aria-label="Historial de seguimientos">
      {sorted.map((fu, idx) => {
        const Icon = STATUS_ICON[fu.status] || Clock;
        const colorClass = STATUS_COLOR[fu.status] || STATUS_COLOR['Activo'];
        const dotClass = STATUS_DOT[fu.status] || 'bg-dark-500';
        const isLast = idx === sorted.length - 1;

        return (
          <div
            key={fu.id || idx}
            className="flex gap-4 animate-fade-in"
            style={{ animationDelay: `${idx * 60}ms` }}
            role="listitem"
          >
            {/* Timeline indicator */}
            <div className="flex flex-col items-center flex-shrink-0">
              <div className={`
                w-8 h-8 rounded-full border flex items-center justify-center flex-shrink-0 z-10
                ${colorClass}
              `}>
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
              {!isLast && (
                <div className="w-px flex-1 bg-gradient-to-b from-dark-600 to-transparent mt-1 mb-0 min-h-[24px]" />
              )}
            </div>

            {/* Contenido del seguimiento */}
            <div className={`flex-1 pb-5 ${isLast ? 'pb-2' : ''}`}>
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <span className="text-xs font-semibold text-slate-100">
                  {formatDate(fu.date)}
                </span>
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs border ${colorClass}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${dotClass}`} />
                  {fu.status}
                </span>
                {idx === 0 && (
                  <span className="text-[10px] bg-primary-500/15 text-primary-400 border border-primary-500/20 px-2 py-0.5 rounded-full font-medium">
                    Más reciente
                  </span>
                )}
              </div>
              <p className="text-sm text-dark-300 leading-relaxed bg-dark-700/30 rounded-lg px-3 py-2.5 border border-dark-600/30">
                {fu.comment}
              </p>
              {/* Badges de controles asociados */}
              {fu.controlIds && fu.controlIds.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {fu.controlIds.map(ctrlId => {
                    const ctrl = controls?.find(c => c.id === ctrlId);
                    if (!ctrl) return null;
                    return (
                      <span key={ctrlId} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-dark-800 text-dark-400 border border-dark-600">
                        <ShieldCheck className="w-3 h-3 text-dark-500" />
                        {ctrl.name}
                      </span>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

FollowUpTimeline.propTypes = {
  followUps: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string,
    date: PropTypes.string,
    comment: PropTypes.string,
    status: PropTypes.string,
    controlIds: PropTypes.array,
  })),
  controls: PropTypes.array,
};

export default FollowUpTimeline;

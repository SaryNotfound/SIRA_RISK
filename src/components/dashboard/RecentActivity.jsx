// ============================================================
// SIRA — RecentActivity
// Timeline de los últimos seguimientos registrados
// ============================================================

import { Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, LEVEL_VARIANT_MAP } from '@/components/common/Badge';
import { EmptyState } from '@/components/common/EmptyState';
import { formatDate, timeAgo } from '@/utils/formatters';
import PropTypes from 'prop-types';

/**
 * Timeline de actividad reciente (seguimientos).
 * @param {Array} activities - Array de seguimientos enriquecidos con datos del riesgo
 */
export function RecentActivity({ activities }) {
  return (
    <div className="sira-card animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-dark-700">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary-400" aria-hidden="true" />
          <h3 className="text-sm font-semibold text-slate-100">Actividad Reciente</h3>
        </div>
        <Link
          to="/control-center"
          className="text-xs text-primary-400 hover:text-primary-300 flex items-center gap-1 transition-colors"
        >
          Ver control <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      {/* Timeline */}
      {activities.length === 0 ? (
        <EmptyState
          title="Sin actividad reciente"
          description="Los seguimientos registrados aparecerán aquí."
        />
      ) : (
        <div className="px-5 py-4 space-y-0">
          {activities.map((activity, idx) => (
            <div
              key={activity.id}
              className="flex gap-4 animate-fade-in"
              style={{ animationDelay: `${idx * 40}ms` }}
            >
              {/* Línea de tiempo */}
              <div className="flex flex-col items-center flex-shrink-0">
                <div className={`
                  w-2.5 h-2.5 rounded-full mt-1 flex-shrink-0 z-10
                  ${activity.riskLevel === 'Crítico' ? 'bg-danger-500' :
                    activity.riskLevel === 'Alto' ? 'bg-orange-500' :
                    activity.riskLevel === 'Moderado' ? 'bg-warning-500' : 'bg-success-500'}
                `} />
                {idx < activities.length - 1 && (
                  <div className="w-px flex-1 bg-dark-700 mt-1 mb-1 min-h-[24px]" />
                )}
              </div>

              {/* Contenido */}
              <div className={`pb-4 flex-1 min-w-0 ${idx === activities.length - 1 ? '' : ''}`}>
                <div className="flex items-start justify-between gap-2 mb-1">
                  <p className="text-xs font-medium text-slate-100 leading-tight">
                    <span className="text-dark-500 font-mono">{activity.riskId}</span>
                    {' '}{activity.riskName}
                  </p>
                  <Badge
                    text={activity.riskLevel}
                    variant={LEVEL_VARIANT_MAP[activity.riskLevel] || 'neutral'}
                    className="flex-shrink-0"
                  />
                </div>
                <p className="text-xs text-dark-400 line-clamp-2 leading-relaxed mb-1">
                  {activity.comment}
                </p>
                <p className="text-[10px] text-dark-600">
                  {formatDate(activity.date)} · {timeAgo(activity.date)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

RecentActivity.propTypes = {
  activities: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string,
    riskId: PropTypes.string,
    riskName: PropTypes.string,
    riskLevel: PropTypes.string,
    comment: PropTypes.string,
    date: PropTypes.string,
  })).isRequired,
};

export default RecentActivity;

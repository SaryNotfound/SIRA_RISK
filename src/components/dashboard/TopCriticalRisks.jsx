// ============================================================
// SIRA — TopCriticalRisks v2
// Tabla resumida de los 5 riesgos con mayor score
// ============================================================

import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { Badge, LEVEL_VARIANT_MAP, STATUS_VARIANT_MAP } from '@/components/common/Badge';
import { EmptyState } from '@/components/common/EmptyState';
import { getLevelStyle } from '@/utils/riskCalculations';
import PropTypes from 'prop-types';

/**
 * Top 5 riesgos críticos para el dashboard.
 * @param {Array} topCritical - Array de los riesgos más críticos
 */
export function TopCriticalRisks({ topCritical }) {
  return (
    <div className="sira-card animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-dark-700">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-danger-400" aria-hidden="true" />
          <h3 className="text-sm font-semibold text-slate-100">Top Riesgos por Score</h3>
        </div>
        <Link
          to="/risks"
          className="text-xs text-primary-400 hover:text-primary-300 flex items-center gap-1 transition-colors"
        >
          Ver todos <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      {/* Tabla */}
      {topCritical.length === 0 ? (
        <EmptyState
          title="Sin riesgos registrados"
          description="Agrega riesgos para verlos aquí."
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="sira-table" aria-label="Top riesgos por score">
            <thead>
              <tr>
                <th>ID</th>
                <th>Riesgo</th>
                <th className="text-center">Score</th>
                <th>Nivel</th>
                <th className="hidden sm:table-cell">Estado</th>
              </tr>
            </thead>
            <tbody>
              {topCritical.map((risk, idx) => {
                const levelStyle = getLevelStyle(risk.level);
                return (
                  <tr key={risk.id} className="animate-fade-in" style={{ animationDelay: `${idx * 50}ms` }}>
                    <td>
                      <span className="text-xs font-mono text-dark-500 bg-dark-700/50 px-1.5 py-0.5 rounded">
                        {risk.id}
                      </span>
                    </td>
                    <td>
                      <p className="text-sm text-slate-100 font-medium leading-tight line-clamp-2 max-w-[200px]">
                        {risk.name}
                      </p>
                      <p className="text-xs text-dark-500 mt-0.5">{risk.category}</p>
                    </td>
                    <td className="text-center">
                      <span
                        className="inline-flex w-9 h-9 rounded-lg items-center justify-center text-sm font-bold leading-none mx-auto"
                        style={{ background: levelStyle.hexBg, color: levelStyle.hex }}
                        title={`Score: ${risk.score}/25`}
                      >
                        {risk.score}
                      </span>
                    </td>
                    <td>
                      <Badge
                        text={risk.level}
                        variant={LEVEL_VARIANT_MAP[risk.level] || 'neutral'}
                        dot
                      />
                    </td>
                    <td className="hidden sm:table-cell">
                      <Badge
                        text={risk.status}
                        variant={STATUS_VARIANT_MAP[risk.status] || 'neutral'}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

TopCriticalRisks.propTypes = {
  topCritical: PropTypes.array.isRequired,
};

export default TopCriticalRisks;

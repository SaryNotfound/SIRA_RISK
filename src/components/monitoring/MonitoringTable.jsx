// ============================================================
// SIRA — MonitoringTable
// Tabla de seguimiento y monitoreo de riesgos
// ============================================================

import { useState } from 'react';
import { Badge, LEVEL_VARIANT_MAP, STATUS_VARIANT_MAP } from '@/components/common/Badge';
import { EmptyState } from '@/components/common/EmptyState';
import { FollowUpTimeline } from './FollowUpTimeline';
import { calcNextReview, formatDate } from '@/utils/formatters';
import { ChevronDown, ChevronUp, PlusCircle, Activity } from 'lucide-react';
import { FollowUpForm } from '@/components/risks/FollowUpForm';
import PropTypes from 'prop-types';

/**
 * Tabla de monitoreo de riesgos activos con seguimientos.
 * @param {Array} monitoringData - Riesgos enriquecidos con datos de seguimiento
 * @param {Function} onAddFollowUp - Callback para agregar seguimiento
 */
export function MonitoringTable({ monitoringData, onAddFollowUp }) {
  const [expandedId, setExpandedId] = useState(null);
  const [showFormId, setShowFormId] = useState(null);

  if (monitoringData.length === 0) {
    return (
      <EmptyState
        icon={Activity}
        title="Sin riesgos en monitoreo"
        description="Los riesgos activos y en seguimiento aparecerán aquí."
      />
    );
  }

  const toggleExpand = (id) => {
    setExpandedId(prev => prev === id ? null : id);
    if (showFormId === id) setShowFormId(null);
  };

  const handleAddFollowUp = (riskId, data) => {
    onAddFollowUp(riskId, data);
    setShowFormId(null);
  };

  return (
    <div className="sira-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="sira-table" aria-label="Tabla de monitoreo de riesgos">
          <thead>
            <tr>
              <th>ID / Riesgo</th>
              <th className="hidden sm:table-cell">Responsable</th>
              <th className="hidden md:table-cell">Indicador</th>
              <th className="hidden lg:table-cell">Frecuencia</th>
              <th>Próx. Revisión</th>
              <th>Estado</th>
              <th className="text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {monitoringData.map((risk) => {
              const nextReview = calcNextReview(risk.lastFollowUpDate, risk.frequency);
              const isExpanded = expandedId === risk.id;
              const showForm = showFormId === risk.id;

              return (
                <>
                  <tr
                    key={risk.id}
                    className={`cursor-pointer ${isExpanded ? 'bg-dark-700/30' : ''}`}
                    onClick={() => toggleExpand(risk.id)}
                    aria-expanded={isExpanded}
                    aria-label={`${risk.name}: ${isExpanded ? 'contraer' : 'expandir'} seguimientos`}
                  >
                    {/* ID / Nombre */}
                    <td>
                      <div className="flex items-center gap-2">
                        {isExpanded
                          ? <ChevronUp className="w-4 h-4 text-primary-400 flex-shrink-0" />
                          : <ChevronDown className="w-4 h-4 text-dark-500 flex-shrink-0" />
                        }
                        <div>
                          <span className="text-xs font-mono text-dark-500">{risk.id}</span>
                          <p className="text-sm font-medium text-slate-100 max-w-[180px] truncate">
                            {risk.name}
                          </p>
                          <Badge
                            text={risk.level}
                            variant={LEVEL_VARIANT_MAP[risk.level] || 'neutral'}
                            className="mt-0.5"
                          />
                        </div>
                      </div>
                    </td>

                    <td className="hidden sm:table-cell">
                      <span className="text-xs text-dark-400">{risk.responsible}</span>
                    </td>

                    <td className="hidden md:table-cell">
                      <span className="text-xs text-dark-400 max-w-[150px] truncate block">
                        {risk.indicator || '—'}
                      </span>
                    </td>

                    <td className="hidden lg:table-cell">
                      <span className="text-xs text-dark-400">{risk.frequency}</span>
                    </td>

                    <td>
                      <span className="text-xs text-slate-100 font-medium">{nextReview}</span>
                      <p className="text-[10px] text-dark-600">
                        {formatDate(risk.lastFollowUpDate)}
                      </p>
                    </td>

                    <td>
                      <Badge
                        text={risk.status}
                        variant={STATUS_VARIANT_MAP[risk.status] || 'neutral'}
                        dot
                      />
                    </td>

                    <td onClick={e => e.stopPropagation()}>
                      <button
                        onClick={() => {
                          setShowFormId(prev => prev === risk.id ? null : risk.id);
                          setExpandedId(risk.id);
                        }}
                        className="btn-icon hover:text-primary-400"
                        aria-label={`Agregar seguimiento a ${risk.name}`}
                        title="Agregar seguimiento"
                      >
                        <PlusCircle className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>

                  {/* Fila expandida: timeline + formulario */}
                  {isExpanded && (
                    <tr key={`${risk.id}-detail`}>
                      <td colSpan={7} className="p-0">
                        <div className="px-5 py-4 bg-dark-900/40 border-t border-dark-700/50 space-y-4">
                          {showForm && (
                            <FollowUpForm
                              onSubmit={(data) => handleAddFollowUp(risk.id, data)}
                              onCancel={() => setShowFormId(null)}
                              currentStatus={risk.status}
                            />
                          )}
                          <div>
                            <p className="text-xs font-semibold text-dark-500 uppercase tracking-wider mb-3">
                              Historial de Seguimientos ({risk.followUps?.length || 0})
                            </p>
                            <FollowUpTimeline followUps={risk.followUps || []} />
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

MonitoringTable.propTypes = {
  monitoringData: PropTypes.array.isRequired,
  onAddFollowUp: PropTypes.func.isRequired,
};

export default MonitoringTable;

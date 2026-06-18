// ============================================================
// SIRA — RiskDetail
// Vista detallada de un riesgo con historial de seguimientos
// ============================================================

import { useState } from 'react';
import { Modal } from '@/components/common/Modal';
import { Badge, LEVEL_VARIANT_MAP, STATUS_VARIANT_MAP } from '@/components/common/Badge';
import { FollowUpForm } from './FollowUpForm';
import { FollowUpTimeline } from '@/components/monitoring/FollowUpTimeline';
import { getLevelStyle, calcLevel } from '@/utils/riskCalculations';
import { formatDate } from '@/utils/formatters';
import { ControlEffectivenessBar } from '@/components/controls/ControlEffectivenessBar';
import { ControlList } from '@/components/controls/ControlList';
import { generateControlId, calcControlEffectiveness } from '@/utils/controlCalculations';
import {
  PlusCircle, Shield, Target, User, Activity,
  BarChart2, Calendar, Tag, ShieldCheck, Info,
} from 'lucide-react';
import PropTypes from 'prop-types';

const TABS = [
  { id: 'info', label: 'Información', icon: Info },
  { id: 'controls', label: 'Controles', icon: ShieldCheck },
  { id: 'followups', label: 'Seguimientos', icon: Activity },
];

const InfoRow = ({ icon: Icon, label, value }) => (
  <div className="flex items-start gap-3">
    <div className="w-7 h-7 rounded-lg bg-dark-700 flex items-center justify-center flex-shrink-0 mt-0.5">
      <Icon className="w-3.5 h-3.5 text-dark-400" />
    </div>
    <div className="min-w-0 flex-1">
      <p className="text-[10px] uppercase tracking-wide text-dark-500 font-semibold">{label}</p>
      <p className="text-sm text-slate-100 mt-0.5 break-words">{value || '—'}</p>
    </div>
  </div>
);

/**
 * Modal de detalle completo de un riesgo.
 * @param {boolean} isOpen
 * @param {Object} risk - Riesgo a mostrar
 * @param {Function} onClose
 * @param {Function} onAddFollowUp - Callback para agregar seguimiento
 * @param {Function} onAddControl - Callback para agregar control
 * @param {Function} onUpdateControl - Callback para actualizar control
 * @param {Function} onDeleteControl - Callback para eliminar control
 */
export function RiskDetail({ 
  isOpen, 
  risk, 
  onClose, 
  onAddFollowUp,
  onAddControl,
  onUpdateControl,
  onDeleteControl,
}) {
  const [showFollowUpForm, setShowFollowUpForm] = useState(false);
  const [activeTab, setActiveTab] = useState('info');

  if (!risk) return null;

  const levelStyle = getLevelStyle(risk.level);

  const handleFollowUpSubmit = (data) => {
    onAddFollowUp(risk.id, data);
    setShowFollowUpForm(false);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`${risk.id} — ${risk.name}`} size="xl">
      <div className="space-y-6">

        {/* ── Tabs de Navegación ── */}
        <div
          className="flex gap-1 p-1 bg-dark-800 border border-dark-700 rounded-xl w-fit mb-4"
          role="tablist"
        >
          {TABS.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
                  transition-all duration-200
                  ${activeTab === tab.id
                    ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30'
                    : 'text-dark-400 hover:text-slate-100 hover:bg-dark-700'
                  }
                `}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.id === 'controls' && risk.controls?.length > 0 && (
                  <span className={`px-1.5 py-0.5 rounded-full text-[10px] ml-1 ${activeTab === tab.id ? 'bg-primary-500/20' : 'bg-dark-700 text-dark-400'}`}>
                    {risk.controls.length}
                  </span>
                )}
                {tab.id === 'followups' && risk.followUps?.length > 0 && (
                  <span className={`px-1.5 py-0.5 rounded-full text-[10px] ml-1 ${activeTab === tab.id ? 'bg-primary-500/20' : 'bg-dark-700 text-dark-400'}`}>
                    {risk.followUps.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* ── Tab: Información ── */}
        {activeTab === 'info' && (
          <div className="space-y-6 animate-fade-in">
            {/* ── Métricas de riesgo: Inherente vs Residual ── */}
            {(() => {
              const { percentage: effectivenessPercent } = calcControlEffectiveness(risk.controls);
              const residualScore = Math.max(0, Math.round(risk.score * (1 - (effectivenessPercent / 100))));
              const residualLevel = calcLevel(residualScore);
              const residualLevelStyle = getLevelStyle(residualLevel);

              return (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Riesgo Inherente */}
                  <div className={`rounded-xl p-4 border ${levelStyle.bg} ${levelStyle.border} flex flex-col justify-between bg-dark-800/40`}>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-dark-400 font-bold">Riesgo Inherente</span>
                      <div className="flex items-baseline gap-1.5 mt-2">
                        <span className="text-3xl font-bold" style={{ color: levelStyle.hex }}>
                          {risk.score}
                        </span>
                        <span className="text-dark-500 text-xs">/25</span>
                      </div>
                      <p className="text-[10px] text-dark-500 mt-1">
                        P({risk.probability}) × I({risk.impact})
                      </p>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <Badge text={`Nivel: ${risk.level}`} variant={LEVEL_VARIANT_MAP[risk.level] || 'neutral'} dot />
                      <Badge text={`Zona: ${risk.zone}`} variant={LEVEL_VARIANT_MAP[risk.level] || 'neutral'} />
                    </div>
                  </div>

                  {/* Riesgo Residual */}
                  <div className={`rounded-xl p-4 border ${residualLevelStyle.bg} ${residualLevelStyle.border} flex flex-col justify-between bg-dark-800/40`}>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-dark-400 font-bold">Riesgo Residual</span>
                      <div className="flex items-baseline gap-1.5 mt-2">
                        <span className="text-3xl font-bold" style={{ color: residualLevelStyle.hex }}>
                          {residualScore}
                        </span>
                        <span className="text-dark-500 text-xs">/25</span>
                      </div>
                      <p className="text-[10px] text-dark-500 mt-1">
                        Inherente ({risk.score}) × (1 - {effectivenessPercent}%)
                      </p>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <Badge text={`Nivel: ${residualLevel}`} variant={LEVEL_VARIANT_MAP[residualLevel] || 'neutral'} dot />
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                        effectivenessPercent >= 80 ? 'bg-primary-500/10 text-primary-400 border-primary-500/25' : 
                        effectivenessPercent >= 60 ? 'bg-success-500/10 text-success-400 border-success-500/25' : 
                        effectivenessPercent > 0 ? 'bg-warning-500/10 text-warning-400 border-warning-500/25' : 
                        'bg-dark-600/30 text-dark-400 border-dark-600/30'
                      }`}>
                        Controles: {effectivenessPercent}%
                      </span>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* ── Información del riesgo en dos columnas ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InfoRow icon={Tag} label="Categoría" value={risk.category} />
              <InfoRow icon={Calendar} label="Fase PMI" value={risk.phase} />
              <InfoRow icon={Target} label="Estrategia" value={risk.strategy} />
              <InfoRow icon={Activity} label="Frecuencia de Revisión" value={risk.frequency} />
              <InfoRow icon={User} label="Responsable" value={risk.responsible} />
              <InfoRow icon={BarChart2} label="Indicador" value={risk.indicator} />
            </div>

            {/* ── Descripción ── */}
            {risk.description && (
              <div>
                <p className="sira-label">Descripción del Riesgo</p>
                <p className="text-sm text-dark-300 leading-relaxed bg-dark-700/40 rounded-lg p-3 border border-dark-600">
                  {risk.description}
                </p>
              </div>
            )}

            {/* ── Acciones de control ── */}
            {risk.actions && (
              <div>
                <p className="sira-label">Acciones de Control</p>
                <p className="text-sm text-dark-300 leading-relaxed bg-dark-700/40 rounded-lg p-3 border border-dark-600">
                  {risk.actions}
                </p>
              </div>
            )}
          </div>
        )}

        {/* ── Tab: Controles ── */}
        {activeTab === 'controls' && (
          <div className="animate-fade-in">
            <ControlEffectivenessBar controls={risk.controls} />
            <ControlList 
              controls={risk.controls}
              onAdd={(data) => {
                const newCtrl = { ...data, id: generateControlId(risk.id, risk.controls) };
                onAddControl?.(risk.id, newCtrl);
              }}
              onUpdate={(data) => onUpdateControl?.(risk.id, data)}
              onDelete={(ctrlId) => onDeleteControl?.(risk.id, ctrlId)}
            />
          </div>
        )}

        {/* ── Tab: Seguimientos ── */}
        {activeTab === 'followups' && (
          <div className="animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <p className="sira-label mb-0">
                Historial de Seguimientos ({risk.followUps?.length || 0})
              </p>
              {!showFollowUpForm && (
                <button
                  onClick={() => setShowFollowUpForm(true)}
                  className="btn-primary text-xs py-1.5"
                  aria-label="Agregar nuevo seguimiento"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  Agregar Seguimiento
                </button>
              )}
            </div>

            {/* Formulario de nuevo seguimiento */}
            {showFollowUpForm && (
              <div className="mb-4">
                <FollowUpForm
                  onSubmit={handleFollowUpSubmit}
                  onCancel={() => setShowFollowUpForm(false)}
                  currentStatus={risk.status}
                  controls={risk.controls}
                />
              </div>
            )}

            {/* Timeline de seguimientos */}
            <FollowUpTimeline 
              followUps={risk.followUps || []} 
              controls={risk.controls} 
            />
          </div>
        )}

        {/* Meta info */}
        <div className="flex items-center justify-between pt-2 border-t border-dark-700">
          <p className="text-xs text-dark-600">
            Creado: {formatDate(risk.createdAt)}
            {risk.updatedAt && ` · Actualizado: ${formatDate(risk.updatedAt)}`}
          </p>
          <div className="flex items-center gap-1">
            <Shield className="w-3 h-3 text-dark-600" />
            <span className="text-xs text-dark-600">SIRA v1.0</span>
          </div>
        </div>
      </div>
    </Modal>
  );
}

RiskDetail.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  risk: PropTypes.object,
  onClose: PropTypes.func.isRequired,
  onAddFollowUp: PropTypes.func.isRequired,
  onAddControl: PropTypes.func,
  onUpdateControl: PropTypes.func,
  onDeleteControl: PropTypes.func,
};

export default RiskDetail;

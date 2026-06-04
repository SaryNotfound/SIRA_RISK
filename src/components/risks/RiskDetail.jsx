// ============================================================
// SIRA — RiskDetail
// Vista detallada de un riesgo con historial de seguimientos
// ============================================================

import { useState } from 'react';
import { Modal } from '@/components/common/Modal';
import { Badge, LEVEL_VARIANT_MAP, STATUS_VARIANT_MAP } from '@/components/common/Badge';
import { FollowUpForm } from './FollowUpForm';
import { FollowUpTimeline } from '@/components/monitoring/FollowUpTimeline';
import { getLevelStyle } from '@/utils/riskCalculations';
import { formatDate } from '@/utils/formatters';
import {
  PlusCircle, Shield, Target, User, Activity,
  BarChart2, Calendar, Tag,
} from 'lucide-react';
import PropTypes from 'prop-types';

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
 */
export function RiskDetail({ isOpen, risk, onClose, onAddFollowUp }) {
  const [showFollowUpForm, setShowFollowUpForm] = useState(false);

  if (!risk) return null;

  const levelStyle = getLevelStyle(risk.level);

  const handleFollowUpSubmit = (data) => {
    onAddFollowUp(risk.id, data);
    setShowFollowUpForm(false);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`${risk.id} — ${risk.name}`} size="xl">
      <div className="space-y-6">

        {/* ── Métricas de riesgo ── */}
        <div className={`rounded-xl p-5 border ${levelStyle.bg} ${levelStyle.border}`}>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="text-xs text-dark-400 mb-1">Score de Riesgo</p>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold" style={{ color: levelStyle.hex }}>
                  {risk.score}
                </span>
                <span className="text-dark-500 text-sm">/25</span>
              </div>
              <p className="text-xs text-dark-500 mt-1">
                P({risk.probability}) × I({risk.impact}) = {risk.score}
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <Badge text={`Nivel: ${risk.level}`} variant={LEVEL_VARIANT_MAP[risk.level] || 'neutral'} dot />
              <Badge text={`Zona: ${risk.zone}`} variant={LEVEL_VARIANT_MAP[risk.level] || 'neutral'} />
              <Badge text={risk.status} variant={STATUS_VARIANT_MAP[risk.status] || 'neutral'} dot />
            </div>
          </div>
        </div>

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

        {/* ── Historial de seguimientos ── */}
        <div>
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
              />
            </div>
          )}

          {/* Timeline de seguimientos */}
          <FollowUpTimeline followUps={risk.followUps || []} />
        </div>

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
};

export default RiskDetail;

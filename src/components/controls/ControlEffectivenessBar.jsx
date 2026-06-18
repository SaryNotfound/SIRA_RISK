// ============================================================
// SIRA — ControlEffectivenessBar
// Barra de progreso y resumen de efectividad de controles
// ============================================================

import { ShieldCheck, Activity, Target } from 'lucide-react';
import { calcControlEffectiveness, getMaturityStyle } from '@/utils/controlCalculations';
import PropTypes from 'prop-types';

export function ControlEffectivenessBar({ controls }) {
  const { average, percentage, maturityLevel, maturityLabel } = calcControlEffectiveness(controls);
  
  const applicableControls = (controls || []).filter(c => c.status !== 'No Aplica');
  const total = applicableControls.length;
  const effective = applicableControls.filter(c => c.evaluation >= 4).length;
  const deficient = applicableControls.filter(c => c.evaluation <= 1).length;
  
  const matStyle = getMaturityStyle(maturityLevel);

  if (!controls || controls.length === 0) return null;

  return (
    <div className="sira-card p-5 mb-5 border-t-2 animate-fade-in" style={{ borderTopColor: matStyle.hex }}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
        
        {/* Lado izquierdo: Info Principal */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="w-5 h-5" style={{ color: matStyle.hex }} />
            <h3 className="text-sm font-bold text-slate-100">Efectividad General de Controles</h3>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ml-2 ${matStyle.bg} ${matStyle.text} ${matStyle.border}`}>
              Madurez: {maturityLabel}
            </span>
          </div>

          {/* Barra de progreso */}
          <div className="mt-3">
            <div className="flex items-end justify-between mb-1.5">
              <span className="text-2xl font-bold leading-none" style={{ color: matStyle.hex }}>
                {percentage}%
              </span>
              <span className="text-[10px] text-dark-500 font-semibold uppercase tracking-wider">
                Promedio: {average} / 5
              </span>
            </div>
            <div className="h-2 w-full bg-dark-700 rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${percentage}%`, backgroundColor: matStyle.hex }}
              />
            </div>
          </div>
        </div>

        {/* Lado derecho: Stats */}
        {total > 0 && (
          <div className="flex gap-4 md:border-l md:border-dark-700 md:pl-5">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-dark-700 flex items-center justify-center border border-dark-600">
                  <Target className="w-3.5 h-3.5 text-dark-400" />
                </div>
                <div>
                  <p className="text-[10px] text-dark-500 font-semibold uppercase">Evaluables</p>
                  <p className="text-sm font-bold text-slate-100">{total} controles</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-success-500/10 flex items-center justify-center border border-success-500/20">
                  <ShieldCheck className="w-3.5 h-3.5 text-success-400" />
                </div>
                <div>
                  <p className="text-[10px] text-success-500/70 font-semibold uppercase">Efectivos (≥4)</p>
                  <p className="text-sm font-bold text-success-400">{effective}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-danger-500/10 flex items-center justify-center border border-danger-500/20">
                  <Activity className="w-3.5 h-3.5 text-danger-400" />
                </div>
                <div>
                  <p className="text-[10px] text-danger-500/70 font-semibold uppercase">Deficientes (≤1)</p>
                  <p className="text-sm font-bold text-danger-400">{deficient}</p>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

ControlEffectivenessBar.propTypes = {
  controls: PropTypes.array,
};

export default ControlEffectivenessBar;

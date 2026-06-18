// ============================================================
// SIRA — RiskMatrix v2
// Matriz 5×5 profesional con leyenda, hover y panel lateral
// ============================================================

import { useState, useCallback } from 'react';
import { getMatrixCellColor, getMatrixCellBg, getLevelStyle } from '@/utils/riskCalculations';
import { calcControlEffectiveness } from '@/utils/controlCalculations';
import { Badge, LEVEL_VARIANT_MAP } from '@/components/common/Badge';
import { X, Target, User, BarChart2, ShieldCheck } from 'lucide-react';
import PropTypes from 'prop-types';

const PROB_LABELS  = ['Muy Baja', 'Baja', 'Media', 'Alta', 'Muy Alta'];
const IMPACT_LABELS = ['Muy Bajo', 'Bajo', 'Medio', 'Alto', 'Muy Alto'];

const ZONES = [
  { label: 'Baja',     color: '#10B981', range: '1–4',  description: 'Riesgo mínimo aceptable' },
  { label: 'Moderada', color: '#F59E0B', range: '5–9',  description: 'Monitoreo periódico' },
  { label: 'Alta',     color: '#F97316', range: '10–16', description: 'Acción activa requerida' },
  { label: 'Crítica',  color: '#EF4444', range: '17–25', description: 'Escalamiento inmediato' },
];

/**
 * Matriz de Riesgos 5×5 interactiva profesional.
 */
export function RiskMatrix({ risks, onRiskClick }) {
  const [selectedCell, setSelectedCell] = useState(null);   // { prob, impact }
  const [hoveredRisk, setHoveredRisk]   = useState(null);

  // Mapa de riesgos por celda
  const riskMap = {};
  risks.forEach(r => {
    const key = `${r.probability}-${r.impact}`;
    if (!riskMap[key]) riskMap[key] = [];
    riskMap[key].push(r);
  });

  const selectedRisks = selectedCell
    ? riskMap[`${selectedCell.prob}-${selectedCell.impact}`] || []
    : [];

  const handleCellClick = useCallback((prob, impact) => {
    const key = `${prob}-${impact}`;
    const cellRisks = riskMap[key] || [];
    if (cellRisks.length === 0) { setSelectedCell(null); return; }
    setSelectedCell(prev =>
      prev?.prob === prob && prev?.impact === impact ? null : { prob, impact }
    );
  }, [riskMap]);

  return (
    <div className="sira-card p-5 animate-fade-in">

      {/* ── Header ── */}
      <div className="flex items-start justify-between mb-5 gap-4 flex-wrap">
        <div>
          <h3 className="text-sm font-semibold text-slate-100">Matriz de Riesgos 5×5</h3>
          <p className="text-xs text-dark-500 mt-0.5">
            Click en una celda para ver los riesgos asignados
          </p>
        </div>

        {/* Leyenda horizontal */}
        <div className="flex flex-wrap gap-2">
          {ZONES.map(z => (
            <div
              key={z.label}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs border"
              style={{ background: z.color + '14', borderColor: z.color + '30', color: z.color }}
              title={`${z.description} · Score ${z.range}`}
            >
              <span className="w-2 h-2 rounded-sm shrink-0" style={{ background: z.color }} />
              <span className="font-semibold">{z.label}</span>
              <span className="text-[10px] opacity-70 hidden sm:inline">{z.range}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto">
        {/* ── Matriz ── */}
        <div className="flex-1 min-w-0">

          {/* Label eje X */}
          <div className="text-center mb-2">
            <span className="text-[10px] text-dark-500 font-semibold uppercase tracking-widest">
              Impacto →
            </span>
          </div>

          {/* Headers impacto */}
          <div className="flex ml-14 sm:ml-20 mb-1 gap-1">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="flex-1 text-center">
                <p className="text-[11px] font-bold text-dark-400">{i}</p>
                <p className="text-[9px] text-dark-600 hidden sm:block leading-tight">{IMPACT_LABELS[i - 1]}</p>
              </div>
            ))}
          </div>

          {/* Filas */}
          <div className="flex gap-1">

            {/* Eje Y: Probabilidad */}
            <div className="flex flex-col gap-1 w-14 sm:w-20 shrink-0">
              {[5, 4, 3, 2, 1].map(p => (
                <div key={p} className="h-12 sm:h-14 flex flex-col items-end justify-center pr-2">
                  <span className="text-[11px] font-bold text-dark-400">{p}</span>
                  <span className="text-[9px] text-dark-600 text-right leading-tight hidden sm:block">
                    {PROB_LABELS[p - 1]}
                  </span>
                </div>
              ))}
            </div>

            {/* Celdas */}
            <div className="flex-1 flex flex-col gap-1">
              {[5, 4, 3, 2, 1].map(prob => (
                <div key={prob} className="flex gap-1">
                  {[1, 2, 3, 4, 5].map(impact => {
                    const key     = `${prob}-${impact}`;
                    const cellRisks = riskMap[key] || [];
                    const score   = prob * impact;
                    const color   = getMatrixCellColor(prob, impact);
                    const bg      = getMatrixCellBg(prob, impact);
                    const isSelected = selectedCell?.prob === prob && selectedCell?.impact === impact;

                    return (
                      <button
                        key={key}
                        onClick={() => handleCellClick(prob, impact)}
                        className={`
                          flex-1 h-12 sm:h-14 rounded-lg flex flex-wrap items-start justify-start p-1 gap-0.5
                          overflow-hidden relative group
                          transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500/50
                          ${cellRisks.length > 0 ? 'cursor-pointer' : 'cursor-default'}
                          ${isSelected ? 'ring-2 scale-95' : ''}
                        `}
                        style={{
                          background: isSelected ? bg.replace('0.1', '0.25').replace('0.12', '0.25').replace('0.15', '0.3') : bg,
                          border: `1.5px solid ${color}${isSelected ? '88' : '22'}`,
                          boxShadow: isSelected ? `0 0 0 2px ${color}44, inset 0 0 0 1px ${color}33` : 'none',
                          ringColor: color,
                        }}
                        aria-label={`Celda P${prob}×I${impact} Score ${score}${cellRisks.length ? `, ${cellRisks.length} riesgo(s)` : ''}`}
                        title={`P${prob} × I${impact} = Score ${score}`}
                      >
                        {/* Score en esquina */}
                        <span
                          className="absolute top-1 right-1 text-[9px] font-bold opacity-40 group-hover:opacity-70 transition-opacity"
                          style={{ color }}
                        >
                          {score}
                        </span>

                        {/* Chips de riesgos */}
                        {cellRisks.slice(0, 3).map(r => (
                          <span
                            key={r.id}
                            onMouseEnter={() => setHoveredRisk(r)}
                            onMouseLeave={() => setHoveredRisk(null)}
                            className="text-[9px] font-bold px-1 py-0.5 rounded leading-none cursor-pointer
                                       transition-all duration-150 hover:scale-110 hover:opacity-100 opacity-90"
                            style={{ background: color + 'cc', color: '#fff' }}
                            title={`${r.id}: ${r.name}`}
                          >
                            {r.id}
                          </span>
                        ))}
                        {cellRisks.length > 3 && (
                          <span
                            className="text-[9px] font-bold px-1 py-0.5 rounded leading-none"
                            style={{ background: color + '60', color: '#fff' }}
                          >
                            +{cellRisks.length - 3}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Label eje Y */}
          <div className="flex items-center ml-14 sm:ml-20 mt-2">
            <span className="text-[10px] text-dark-500 font-semibold uppercase tracking-widest">
              ↑ Probabilidad
            </span>
          </div>
        </div>

        {/* ── Panel lateral de celda seleccionada ── */}
        {selectedCell && selectedRisks.length > 0 && (
          <div className="w-64 shrink-0 animate-fade-in">
            <div className="sira-card p-3 h-full">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-xs font-semibold text-slate-100">
                    P{selectedCell.prob} × I{selectedCell.impact}
                  </p>
                  <p className="text-[10px] text-dark-500">
                    Score {selectedCell.prob * selectedCell.impact}/25 · {selectedRisks.length} riesgo(s)
                  </p>
                </div>
                <button
                  onClick={() => setSelectedCell(null)}
                  className="btn-icon p-1"
                  aria-label="Cerrar panel"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-2 overflow-y-auto scroll-area max-h-72">
                {selectedRisks.map(r => {
                  const style = getLevelStyle(r.level);
                  return (
                    <button
                      key={r.id}
                      onClick={() => onRiskClick(r)}
                      className="w-full text-left p-3 rounded-xl border transition-all duration-200 hover:scale-[1.02] focus:outline-none focus:ring-1 focus:ring-primary-500/50"
                      style={{ background: style.hexBg, borderColor: style.hex + '40' }}
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[10px] font-mono text-dark-500">{r.id}</span>
                        <Badge text={r.level} variant={LEVEL_VARIANT_MAP[r.level] || 'neutral'} />
                      </div>
                      <p className="text-xs font-medium text-slate-100 leading-tight line-clamp-2">{r.name}</p>
                      <div className="flex items-center gap-3 mt-2 flex-wrap">
                        <span className="flex items-center gap-1 text-[10px] text-dark-400">
                          <BarChart2 className="w-3 h-3" />
                          Score {r.score}
                        </span>
                        <span className="flex items-center gap-1 text-[10px] text-dark-400 truncate">
                          <User className="w-3 h-3 shrink-0" />
                          <span className="truncate">{r.responsible}</span>
                        </span>
                        {r.controls?.length > 0 && (
                          <span 
                            className="flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded border border-dark-600 bg-dark-700/50"
                            title={`Efectividad: ${calcControlEffectiveness(r.controls).percentage}%`}
                          >
                            <ShieldCheck className="w-3 h-3 text-primary-400" />
                            {r.controls.length} ctrls
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Hover tooltip de riesgo ── */}
      {hoveredRisk && !selectedCell && (
        <div className="mt-4 p-3 bg-dark-700 border border-dark-600 rounded-xl text-xs space-y-1 animate-fade-in">
          <div className="flex items-center gap-2">
            <span className="font-mono text-dark-500">{hoveredRisk.id}</span>
            <Badge text={hoveredRisk.level} variant={LEVEL_VARIANT_MAP[hoveredRisk.level] || 'neutral'} dot />
          </div>
          <p className="text-slate-100 font-medium">{hoveredRisk.name}</p>
          <div className="flex items-center gap-4 text-dark-400">
            <span className="flex items-center gap-1"><Target className="w-3 h-3" />{hoveredRisk.strategy}</span>
            <span className="flex items-center gap-1"><User className="w-3 h-3" />{hoveredRisk.responsible}</span>
          </div>
          {hoveredRisk.controls?.length > 0 && (
            <div className="flex items-center gap-1 text-primary-400/80 pt-1 border-t border-dark-600 mt-1">
              <ShieldCheck className="w-3 h-3" />
              <span>{hoveredRisk.controls.length} controles · Efectividad {calcControlEffectiveness(hoveredRisk.controls).percentage}%</span>
            </div>
          )}
        </div>
      )}

      {/* ── Stats resumen ── */}
      <div className="mt-5 pt-4 border-t border-dark-700 grid grid-cols-2 sm:grid-cols-4 gap-3">
        {ZONES.map(z => {
          const count = risks.filter(r => r.level === z.label || r.zone === z.label
            || (z.label === 'Crítica' && r.level === 'Crítico')
            || (z.label === 'Alta' && r.level === 'Alto')
            || (z.label === 'Moderada' && r.level === 'Moderado')
            || (z.label === 'Baja' && r.level === 'Bajo')
          ).length;
          // correct mapping
          const lvlMap = { Baja: 'Bajo', Moderada: 'Moderado', Alta: 'Alto', Crítica: 'Crítico' };
          const correctCount = risks.filter(r => r.level === lvlMap[z.label]).length;
          return (
            <div
              key={z.label}
              className="flex items-center gap-2.5 p-2.5 rounded-xl"
              style={{ background: z.color + '12', border: `1px solid ${z.color}25` }}
            >
              <span className="w-3 h-3 rounded-sm shrink-0" style={{ background: z.color }} />
              <div>
                <p className="text-[10px] text-dark-500">Zona {z.label}</p>
                <p className="text-base font-bold leading-none mt-0.5" style={{ color: z.color }}>
                  {correctCount}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

RiskMatrix.propTypes = {
  risks: PropTypes.array.isRequired,
  onRiskClick: PropTypes.func.isRequired,
};

export default RiskMatrix;

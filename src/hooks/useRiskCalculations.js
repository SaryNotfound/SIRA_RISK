// ============================================================
// SIRA — useRiskCalculations
// Hook para cálculos derivados del array de riesgos
// ============================================================

import { useMemo } from 'react';
import { formatDate } from '@/utils/formatters';

/**
 * Calcula KPIs, agrupaciones y datos derivados del array de riesgos.
 * @param {Array} risks - Array de riesgos del contexto
 * @returns {Object} KPIs, agrupaciones, top riesgos, actividad reciente
 */
export function useRiskCalculations(risks = []) {

  const kpis = useMemo(() => ({
    total:    risks.length,
    critical: risks.filter(r => r.level === 'Crítico').length,
    high:     risks.filter(r => r.level === 'Alto').length,
    moderate: risks.filter(r => r.level === 'Moderado').length,
    low:      risks.filter(r => r.level === 'Bajo').length,
    mitigated:risks.filter(r => r.status === 'Mitigado').length,
    active:   risks.filter(r => r.status === 'Activo').length,
    tracking: risks.filter(r => r.status === 'En Seguimiento').length,
    closed:   risks.filter(r => r.status === 'Cerrado').length,
    avgScore: risks.length
      ? Math.round(risks.reduce((sum, r) => sum + (r.score || 0), 0) / risks.length)
      : 0,
  }), [risks]);

  // ── Agrupaciones para gráficos ────────────────────────────

  const byCategory = useMemo(() => {
    const map = {};
    risks.forEach(r => {
      map[r.category] = (map[r.category] || 0) + 1;
    });
    return Object.entries(map)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [risks]);

  const byPhase = useMemo(() => {
    const phases = ['Inicio', 'Planificación', 'Ejecución', 'Monitoreo y Control', 'Cierre'];
    return phases
      .map(phase => ({
        name: phase,
        shortName: phase === 'Monitoreo y Control' ? 'Monit. y Ctrl.' : phase,
        value: risks.filter(r => r.phase === phase).length,
      }))
      .filter(p => p.value > 0);
  }, [risks]);

  const byStrategy = useMemo(() => {
    const strategies = ['Evitar', 'Mitigar', 'Transferir', 'Aceptar'];
    const colors = {
      'Evitar': '#EF4444',
      'Mitigar': '#F59E0B',
      'Transferir': '#6366F1',
      'Aceptar': '#10B981',
    };
    return strategies
      .map(strategy => ({
        name: strategy,
        value: risks.filter(r => r.strategy === strategy).length,
        fill: colors[strategy],
      }))
      .filter(s => s.value > 0);
  }, [risks]);

  const byZone = useMemo(() => {
    const zones = [
      { name: 'Baja', level: 'Bajo', color: '#10B981' },
      { name: 'Moderada', level: 'Moderado', color: '#F59E0B' },
      { name: 'Alta', level: 'Alto', color: '#F97316' },
      { name: 'Crítica', level: 'Crítico', color: '#EF4444' },
    ];
    return zones.map(z => ({
      ...z,
      value: risks.filter(r => r.level === z.level).length,
    }));
  }, [risks]);

  // ── Top 5 riesgos críticos por score ──────────────────────
  const topCritical = useMemo(() => {
    return [...risks]
      .sort((a, b) => (b.score || 0) - (a.score || 0))
      .slice(0, 5);
  }, [risks]);

  // ── Actividad reciente: últimos seguimientos ───────────────
  const recentActivity = useMemo(() => {
    const allFollowUps = [];
    risks.forEach(risk => {
      (risk.followUps || []).forEach(fu => {
        allFollowUps.push({
          ...fu,
          riskId: risk.id,
          riskName: risk.name,
          riskLevel: risk.level,
        });
      });
    });
    return allFollowUps
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 8);
  }, [risks]);

  // ── Datos para la tabla de monitoreo ─────────────────────
  const monitoringData = useMemo(() => {
    return risks
      .filter(r => r.status !== 'Cerrado')
      .map(risk => {
        const lastFU = risk.followUps?.length
          ? risk.followUps[risk.followUps.length - 1]
          : null;
        return {
          ...risk,
          lastFollowUpDate: lastFU?.date || risk.createdAt,
          lastComment: lastFU?.comment || '—',
        };
      });
  }, [risks]);

  // ── KPIs de Controles ────────────────────────────────────
  const controlKpis = useMemo(() => {
    let totalControls = 0;
    let effectiveControls = 0;
    let deficientControls = 0;
    let risksWithoutControls = 0;
    let sumEvaluations = 0;
    let evaluableControls = 0;

    risks.forEach(risk => {
      const controls = risk.controls || [];
      if (controls.length === 0) {
        risksWithoutControls++;
      } else {
        totalControls += controls.length;
        controls.forEach(ctrl => {
          if (ctrl.status !== 'No Aplica') {
            evaluableControls++;
            sumEvaluations += (ctrl.evaluation || 0);
            if (ctrl.evaluation >= 4) effectiveControls++;
            if (ctrl.evaluation <= 1) deficientControls++;
          }
        });
      }
    });

    const globalAvgEffectiveness = evaluableControls > 0
      ? Math.round((sumEvaluations / (evaluableControls * 5)) * 100)
      : 0;

    return {
      totalControls,
      effectiveControls,
      deficientControls,
      risksWithoutControls,
      globalAvgEffectiveness,
    };
  }, [risks]);

  return {
    kpis,
    byCategory,
    byPhase,
    byStrategy,
    byZone,
    topCritical,
    recentActivity,
    monitoringData,
    controlKpis,
  };
}

export default useRiskCalculations;

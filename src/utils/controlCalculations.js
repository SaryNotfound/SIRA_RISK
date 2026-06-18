// ============================================================
// SIRA — Utilidades de Cálculo de Controles
// Funciones puras para evaluar efectividad de controles
// ============================================================

import { CONTROL_MATURITY_COLORS, CONTROL_EVALUATION_SCALE } from '@/data/categories';

/**
 * Calcula la efectividad general de los controles de un riesgo.
 * Ignora los controles con estado 'No Aplica'.
 * @param {Array} controls - Array de controles
 * @returns {Object} { average, percentage, maturityLevel, maturityLabel }
 */
export function calcControlEffectiveness(controls = []) {
  if (!controls || controls.length === 0) {
    return { average: 0, percentage: 0, maturityLevel: 0, maturityLabel: 'Sin Control' };
  }

  const applicableControls = controls.filter(c => c.status !== 'No Aplica');
  
  if (applicableControls.length === 0) {
    return { average: 0, percentage: 0, maturityLevel: 0, maturityLabel: 'Sin Control' };
  }

  const sum = applicableControls.reduce((acc, curr) => acc + (Number(curr.evaluation) || 0), 0);
  const average = sum / applicableControls.length;
  
  // Escala máxima es 5
  const percentage = Math.round((average / 5) * 100);
  
  let maturityLabel = 'Sin Control';
  let maturityLevel = 0;
  
  if (average >= 4.5) {
    maturityLabel = 'Excelente';
    maturityLevel = 5;
  } else if (average >= 3.5) {
    maturityLabel = 'Bueno';
    maturityLevel = 4;
  } else if (average >= 2.5) {
    maturityLabel = 'Aceptable';
    maturityLevel = 3;
  } else if (average >= 1.5) {
    maturityLabel = 'Deficiente';
    maturityLevel = 2;
  } else if (average >= 1.0) {
    maturityLabel = 'Crítico';
    maturityLevel = 1;
  } else {
    maturityLabel = 'Sin Control';
    maturityLevel = 0;
  }

  return { average: Number(average.toFixed(1)), percentage, maturityLevel, maturityLabel };
}

/**
 * Retorna las clases Tailwind CSS de color para un nivel de madurez (0-5).
 * @param {number} level
 */
export function getMaturityStyle(level) {
  const safeLevel = Math.max(0, Math.min(5, Math.round(Number(level) || 0)));
  const colors = CONTROL_MATURITY_COLORS[safeLevel] || CONTROL_MATURITY_COLORS[0];
  
  const scaleItem = CONTROL_EVALUATION_SCALE.find(s => s.value === safeLevel);
  const label = scaleItem ? scaleItem.label.split('—')[1].trim() : 'Sin Control';
  
  return { ...colors, label };
}

/**
 * Retorna el estilo del badge según el estado del control.
 * @param {string} status 
 */
export function getControlStatusStyle(status) {
  const styles = {
    'Planificado': { bg: 'bg-dark-600/40', text: 'text-dark-400', border: 'border-dark-600/30' },
    'En Implementación': { bg: 'bg-warning-500/20', text: 'text-warning-400', border: 'border-warning-500/30' },
    'Implementado': { bg: 'bg-primary-500/20', text: 'text-primary-400', border: 'border-primary-500/30' },
    'No Aplica': { bg: 'bg-dark-700/50', text: 'text-dark-500', border: 'border-dark-700/50' }
  };
  return styles[status] || styles['Planificado'];
}

/**
 * Genera el próximo ID de control basado en el ID del riesgo.
 * @param {string} riskId - ID del riesgo (ej: 'R001')
 * @param {Array} controls - Array de controles existentes en el riesgo
 * @returns {string} Nuevo ID (ej: 'ctrl-R001-3')
 */
export function generateControlId(riskId, controls = []) {
  if (!controls || controls.length === 0) return `ctrl-${riskId}-1`;
  
  const nums = controls.map(c => {
    const parts = c.id.split('-');
    return parseInt(parts[parts.length - 1], 10);
  }).filter(n => !isNaN(n));
  
  const max = Math.max(...nums, 0);
  return `ctrl-${riskId}-${max + 1}`;
}

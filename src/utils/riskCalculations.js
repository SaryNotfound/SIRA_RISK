// ============================================================
// SIRA — Utilidades de Cálculo de Riesgos
// Funciones puras para calcular Score, Nivel y Zona
// ============================================================

/**
 * Calcula el score de riesgo.
 * @param {number} probability - Probabilidad (1-5)
 * @param {number} impact - Impacto (1-5)
 * @returns {number} Score = Probabilidad × Impacto
 */
export function calcScore(probability, impact) {
  const p = Number(probability) || 0;
  const i = Number(impact) || 0;
  return p * i;
}

/**
 * Determina el nivel de riesgo según el score.
 * @param {number} score
 * @returns {string} 'Bajo' | 'Moderado' | 'Alto' | 'Crítico'
 */
export function calcLevel(score) {
  const s = Number(score) || 0;
  if (s >= 17) return 'Crítico';
  if (s >= 10) return 'Alto';
  if (s >= 5)  return 'Moderado';
  return 'Bajo';
}

/**
 * Determina la zona de riesgo en la matriz 5×5.
 * @param {number} probability
 * @param {number} impact
 * @returns {string} 'Crítica' | 'Alta' | 'Moderada' | 'Baja'
 */
export function calcZone(probability, impact) {
  const score = calcScore(probability, impact);
  if (score >= 17) return 'Crítica';
  if (score >= 10) return 'Alta';
  if (score >= 5)  return 'Moderada';
  return 'Baja';
}

/**
 * Calcula todos los derivados de un riesgo de una vez.
 * @param {number} probability
 * @param {number} impact
 * @returns {{ score: number, level: string, zone: string }}
 */
export function calcRiskMetrics(probability, impact) {
  const score = calcScore(probability, impact);
  const level = calcLevel(score);
  const zone = calcZone(probability, impact);
  return { score, level, zone };
}

/**
 * Retorna las clases Tailwind CSS de color para un nivel dado.
 * @param {string} level - 'Bajo' | 'Moderado' | 'Alto' | 'Crítico'
 * @returns {{ bg: string, text: string, border: string, hex: string }}
 */
export function getLevelStyle(level) {
  const styles = {
    Bajo: {
      bg: 'bg-success-500/20',
      text: 'text-success-400',
      border: 'border-success-500/40',
      hex: '#10B981',
      hexBg: 'rgba(16, 185, 129, 0.15)',
    },
    Moderado: {
      bg: 'bg-warning-500/20',
      text: 'text-warning-400',
      border: 'border-warning-500/40',
      hex: '#F59E0B',
      hexBg: 'rgba(245, 158, 11, 0.15)',
    },
    Alto: {
      bg: 'bg-orange-500/20',
      text: 'text-orange-400',
      border: 'border-orange-500/40',
      hex: '#F97316',
      hexBg: 'rgba(249, 115, 22, 0.15)',
    },
    Crítico: {
      bg: 'bg-danger-500/20',
      text: 'text-danger-400',
      border: 'border-danger-500/40',
      hex: '#EF4444',
      hexBg: 'rgba(239, 68, 68, 0.15)',
    },
  };
  return styles[level] || styles['Bajo'];
}

/**
 * Retorna el color hex de la celda de la matriz 5×5.
 * @param {number} probability - fila (1-5)
 * @param {number} impact - columna (1-5)
 * @returns {string} hex color
 */
export function getMatrixCellColor(probability, impact) {
  const score = calcScore(probability, impact);
  if (score >= 17) return '#EF4444'; // Crítico - Rojo
  if (score >= 10) return '#F97316'; // Alto - Naranja
  if (score >= 5)  return '#F59E0B'; // Moderado - Amarillo
  return '#10B981'; // Bajo - Verde
}

/**
 * Retorna el color de fondo translúcido de la celda de la matriz.
 * @param {number} probability
 * @param {number} impact
 * @returns {string} rgba color
 */
export function getMatrixCellBg(probability, impact) {
  const score = calcScore(probability, impact);
  if (score >= 17) return 'rgba(239, 68, 68, 0.15)';
  if (score >= 10) return 'rgba(249, 115, 22, 0.12)';
  if (score >= 5)  return 'rgba(245, 158, 11, 0.12)';
  return 'rgba(16, 185, 129, 0.12)';
}

/**
 * Genera el próximo ID de riesgo basado en el array existente.
 * @param {Array} risks - Array de riesgos existentes
 * @returns {string} Nuevo ID (ej: 'R011')
 */
export function generateRiskId(risks) {
  if (!risks || risks.length === 0) return 'R001';
  const nums = risks
    .map(r => parseInt(r.id.replace('R', ''), 10))
    .filter(n => !isNaN(n));
  const max = Math.max(...nums, 0);
  return `R${String(max + 1).padStart(3, '0')}`;
}

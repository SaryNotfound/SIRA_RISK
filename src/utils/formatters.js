// ============================================================
// SIRA — Utilidades de Formato
// ============================================================

/**
 * Formatea una fecha ISO a DD/MM/YYYY
 * @param {string|Date} date
 * @returns {string}
 */
export function formatDate(date) {
  if (!date) return '—';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '—';
  const day   = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year  = d.getFullYear();
  return `${day}/${month}/${year}`;
}

/**
 * Formatea una fecha ISO a DD/MM/YYYY HH:mm
 * @param {string|Date} date
 * @returns {string}
 */
export function formatDateTime(date) {
  if (!date) return '—';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '—';
  const day    = String(d.getDate()).padStart(2, '0');
  const month  = String(d.getMonth() + 1).padStart(2, '0');
  const year   = d.getFullYear();
  const hours  = String(d.getHours()).padStart(2, '0');
  const mins   = String(d.getMinutes()).padStart(2, '0');
  return `${day}/${month}/${year} ${hours}:${mins}`;
}

/**
 * Calcula la próxima fecha de revisión basada en frecuencia y último seguimiento.
 * @param {string|Date} lastFollowUp - Fecha del último seguimiento
 * @param {string} frequency - 'Semanal' | 'Quincenal' | 'Mensual' | 'Trimestral'
 * @returns {string} Fecha formateada DD/MM/YYYY
 */
export function calcNextReview(lastFollowUp, frequency) {
  if (!lastFollowUp) return '—';
  const d = new Date(lastFollowUp);
  if (isNaN(d.getTime())) return '—';

  const days = {
    'Semanal': 7,
    'Quincenal': 14,
    'Mensual': 30,
    'Trimestral': 90,
  };

  const addDays = days[frequency] || 7;
  d.setDate(d.getDate() + addDays);
  return formatDate(d);
}

/**
 * Retorna tiempo relativo (hace X días/horas).
 * @param {string|Date} date
 * @returns {string}
 */
export function timeAgo(date) {
  if (!date) return '';
  const d = new Date(date);
  const now = new Date();
  const diffMs = now - d;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffMins  = Math.floor(diffMs / (1000 * 60));

  if (diffDays > 30) return `hace ${Math.floor(diffDays / 30)} mes(es)`;
  if (diffDays > 0)  return `hace ${diffDays} día${diffDays !== 1 ? 's' : ''}`;
  if (diffHours > 0) return `hace ${diffHours} hora${diffHours !== 1 ? 's' : ''}`;
  if (diffMins > 0)  return `hace ${diffMins} min`;
  return 'Ahora mismo';
}

/**
 * Genera un ID único para seguimientos.
 * @param {string} riskId
 * @param {Array} followUps
 * @returns {string}
 */
export function generateFollowUpId(riskId, followUps) {
  const count = (followUps?.length || 0) + 1;
  return `fu-${riskId.toLowerCase()}-${count}-${Date.now()}`;
}

/**
 * Trunca texto a un número máximo de caracteres.
 * @param {string} text
 * @param {number} max
 * @returns {string}
 */
export function truncate(text, max = 60) {
  if (!text) return '';
  return text.length > max ? `${text.slice(0, max)}…` : text;
}

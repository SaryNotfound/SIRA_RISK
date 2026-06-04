// ============================================================
// SIRA — Badge
// Pill de estado/nivel con colores semánticos
// ============================================================

import PropTypes from 'prop-types';

const VARIANT_STYLES = {
  critical: 'bg-danger-500/20 text-danger-400 border-danger-500/30',
  high:     'bg-orange-500/20 text-orange-400 border-orange-500/30',
  moderate: 'bg-warning-500/20 text-warning-400 border-warning-500/30',
  low:      'bg-success-500/20 text-success-400 border-success-500/30',
  primary:  'bg-primary-500/20 text-primary-400 border-primary-500/30',
  secondary:'bg-secondary-500/20 text-secondary-400 border-secondary-500/30',
  success:  'bg-success-500/20 text-success-400 border-success-500/30',
  warning:  'bg-warning-500/20 text-warning-400 border-warning-500/30',
  danger:   'bg-danger-500/20 text-danger-400 border-danger-500/30',
  neutral:  'bg-dark-700/40 text-dark-400 border-dark-600/30',
  info:     'bg-primary-500/20 text-primary-400 border-primary-500/30',
};

// Mapeo de nivel a variante
export const LEVEL_VARIANT_MAP = {
  'Crítico': 'critical',
  'Alto': 'high',
  'Moderado': 'moderate',
  'Bajo': 'low',
};

// Mapeo de estado a variante
export const STATUS_VARIANT_MAP = {
  'Activo': 'primary',
  'En Seguimiento': 'warning',
  'Mitigado': 'success',
  'Cerrado': 'neutral',
};

/**
 * Badge de estado con color semántico.
 * @param {string} text - Texto del badge
 * @param {string} variant - Variante de color
 * @param {boolean} dot - Mostrar punto indicador
 * @param {string} className - Clases adicionales
 */
export function Badge({ text, variant = 'neutral', dot = false, className = '' }) {
  const styles = VARIANT_STYLES[variant] || VARIANT_STYLES.neutral;

  return (
    <span
      className={`badge ${styles} ${className}`}
      role="status"
      aria-label={text}
    >
      {dot && (
        <span
          className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
            variant === 'critical' ? 'bg-danger-500' :
            variant === 'high' ? 'bg-orange-500' :
            variant === 'moderate' ? 'bg-warning-500' :
            variant === 'low' ? 'bg-success-500' :
            variant === 'success' ? 'bg-success-500' :
            variant === 'warning' ? 'bg-warning-500' :
            variant === 'danger' ? 'bg-danger-500' :
            variant === 'primary' ? 'bg-primary-500' :
            'bg-dark-500'
          }`}
          aria-hidden="true"
        />
      )}
      {text}
    </span>
  );
}

Badge.propTypes = {
  text: PropTypes.string.isRequired,
  variant: PropTypes.oneOf(Object.keys(VARIANT_STYLES)),
  dot: PropTypes.bool,
  className: PropTypes.string,
};

export default Badge;

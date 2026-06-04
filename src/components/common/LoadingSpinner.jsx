// ============================================================
// SIRA — LoadingSpinner
// Indicador de carga con variantes
// ============================================================

import PropTypes from 'prop-types';

/**
 * Spinner de carga.
 * @param {string} size - 'sm'|'md'|'lg'
 * @param {string} variant - 'inline'|'center'|'overlay'
 * @param {string} label - Texto accesible
 */
export function LoadingSpinner({ size = 'md', variant = 'inline', label = 'Cargando...' }) {
  const sizeClasses = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-2',
    lg: 'w-12 h-12 border-3',
  };

  const spinner = (
    <div
      className={`
        ${sizeClasses[size] || sizeClasses.md}
        border-dark-600 border-t-primary-500 rounded-full animate-spin
      `}
      role="status"
      aria-label={label}
    />
  );

  if (variant === 'center') {
    return (
      <div className="flex flex-col items-center justify-center py-12 gap-3">
        {spinner}
        <p className="text-sm text-dark-500">{label}</p>
      </div>
    );
  }

  if (variant === 'overlay') {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-dark-900/50 backdrop-blur-sm rounded-xl z-10">
        {spinner}
      </div>
    );
  }

  return spinner;
}

LoadingSpinner.propTypes = {
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  variant: PropTypes.oneOf(['inline', 'center', 'overlay']),
  label: PropTypes.string,
};

export default LoadingSpinner;

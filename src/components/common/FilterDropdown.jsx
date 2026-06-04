// ============================================================
// SIRA — FilterDropdown
// Select estilizado para filtros con indicador de activo
// ============================================================

import { ChevronDown } from 'lucide-react';
import PropTypes from 'prop-types';

/**
 * Dropdown de filtro estilizado.
 * @param {string} label - Label del filtro
 * @param {Array<{value: string, label: string}>} options - Opciones del select
 * @param {string} value - Valor seleccionado
 * @param {Function} onChange - Callback al cambiar
 * @param {string} className - Clases adicionales
 */
export function FilterDropdown({ label, options, value, onChange, className = '' }) {
  const isActive = Boolean(value);

  return (
    <div className={`relative ${className}`}>
      <label className="sr-only" htmlFor={`filter-${label}`}>
        Filtrar por {label}
      </label>
      <select
        id={`filter-${label}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`
          sira-select text-sm
          ${isActive ? 'border-primary-500/50 text-primary-300' : ''}
        `}
        aria-label={`Filtrar por ${label}`}
      >
        <option value="">Todos ({label})</option>
        {options.map((opt) => (
          <option key={opt.value || opt} value={opt.value || opt}>
            {opt.label || opt}
          </option>
        ))}
      </select>
      {isActive && (
        <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary-500 rounded-full" aria-hidden="true" />
      )}
    </div>
  );
}

FilterDropdown.propTypes = {
  label: PropTypes.string.isRequired,
  options: PropTypes.arrayOf(
    PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.shape({ value: PropTypes.string, label: PropTypes.string }),
    ])
  ).isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default FilterDropdown;

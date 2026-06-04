// ============================================================
// SIRA — SearchBar
// Barra de búsqueda con debounce y clear button
// ============================================================

import { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import PropTypes from 'prop-types';

/**
 * Barra de búsqueda con debounce.
 * @param {string} value - Valor actual
 * @param {Function} onChange - Callback al cambiar
 * @param {string} placeholder - Placeholder del input
 * @param {number} debounceMs - Delay de debounce (ms)
 * @param {string} className - Clases adicionales
 */
export function SearchBar({
  value,
  onChange,
  placeholder = 'Buscar...',
  debounceMs = 250,
  className = '',
}) {
  const [localValue, setLocalValue] = useState(value || '');
  const debounceTimer = useRef(null);

  // Sincronizar con prop externa
  useEffect(() => {
    setLocalValue(value || '');
  }, [value]);

  const handleChange = (e) => {
    const newVal = e.target.value;
    setLocalValue(newVal);

    clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      onChange(newVal);
    }, debounceMs);
  };

  const handleClear = () => {
    setLocalValue('');
    onChange('');
  };

  // Cleanup
  useEffect(() => {
    return () => clearTimeout(debounceTimer.current);
  }, []);

  return (
    <div className={`relative ${className}`}>
      <Search
        className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500 pointer-events-none"
        aria-hidden="true"
      />
      <input
        type="search"
        value={localValue}
        onChange={handleChange}
        placeholder={placeholder}
        className="sira-input pl-9 pr-9"
        aria-label={placeholder}
        id="search-input"
      />
      {localValue && (
        <button
          onClick={handleClear}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded text-dark-500 hover:text-slate-100 transition-colors"
          aria-label="Limpiar búsqueda"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

SearchBar.propTypes = {
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  debounceMs: PropTypes.number,
  className: PropTypes.string,
};

export default SearchBar;

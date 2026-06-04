// ============================================================
// SIRA — RiskFilters
// Panel de filtros para la tabla de riesgos
// ============================================================

import { FilterDropdown } from '@/components/common/FilterDropdown';
import { SearchBar } from '@/components/common/SearchBar';
import { X, SlidersHorizontal } from 'lucide-react';
import {
  CATEGORIES, PMI_PHASES, STRATEGIES, STATUSES,
} from '@/data/categories';
import PropTypes from 'prop-types';

const LEVEL_OPTIONS = ['Bajo', 'Moderado', 'Alto', 'Crítico'];

/**
 * Barra de búsqueda y filtros para la gestión de riesgos.
 * @param {string} searchTerm - Valor de búsqueda
 * @param {Function} onSearchChange - Callback búsqueda
 * @param {Object} filters - Estado de filtros activos
 * @param {Function} onFilterChange - Callback de filtro
 * @param {Function} onClearFilters - Limpia todos los filtros
 * @param {number} activeFilterCount - Cantidad de filtros activos
 * @param {number} resultsCount - Cantidad de resultados filtrados
 */
export function RiskFilters({
  searchTerm,
  onSearchChange,
  filters,
  onFilterChange,
  onClearFilters,
  activeFilterCount,
  resultsCount,
}) {
  return (
    <div className="sira-card p-4 space-y-3">
      {/* Fila 1: búsqueda + contador */}
      <div className="flex items-center gap-3">
        <SearchBar
          value={searchTerm}
          onChange={onSearchChange}
          placeholder="Buscar por nombre, categoría, responsable o ID..."
          className="flex-1"
        />
        <div className="flex items-center gap-2 flex-shrink-0">
          <SlidersHorizontal className="w-4 h-4 text-dark-500" aria-hidden="true" />
          <span className="text-xs text-dark-500 hidden sm:inline whitespace-nowrap">
            {resultsCount} resultado{resultsCount !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Fila 2: filtros dropdown */}
      <div className="flex flex-wrap gap-2 items-center">
        <FilterDropdown
          label="Categoría"
          options={CATEGORIES}
          value={filters.category}
          onChange={(val) => onFilterChange('category', val)}
          className="min-w-[130px] flex-1 sm:flex-none"
        />
        <FilterDropdown
          label="Fase"
          options={PMI_PHASES}
          value={filters.phase}
          onChange={(val) => onFilterChange('phase', val)}
          className="min-w-[130px] flex-1 sm:flex-none"
        />
        <FilterDropdown
          label="Nivel"
          options={LEVEL_OPTIONS}
          value={filters.level}
          onChange={(val) => onFilterChange('level', val)}
          className="min-w-[110px] flex-1 sm:flex-none"
        />
        <FilterDropdown
          label="Estado"
          options={STATUSES}
          value={filters.status}
          onChange={(val) => onFilterChange('status', val)}
          className="min-w-[130px] flex-1 sm:flex-none"
        />
        <FilterDropdown
          label="Estrategia"
          options={STRATEGIES}
          value={filters.strategy}
          onChange={(val) => onFilterChange('strategy', val)}
          className="min-w-[120px] flex-1 sm:flex-none"
        />

        {/* Botón limpiar filtros */}
        {activeFilterCount > 0 && (
          <button
            onClick={onClearFilters}
            className="btn-ghost text-danger-400 hover:text-danger-300 hover:bg-danger-500/10 flex-shrink-0"
            aria-label="Limpiar todos los filtros"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">Limpiar</span>
            <span className="inline-flex items-center justify-center w-4 h-4 bg-danger-500/20 rounded-full text-[10px] font-bold text-danger-400">
              {activeFilterCount}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

RiskFilters.propTypes = {
  searchTerm: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  filters: PropTypes.object.isRequired,
  onFilterChange: PropTypes.func.isRequired,
  onClearFilters: PropTypes.func.isRequired,
  activeFilterCount: PropTypes.number.isRequired,
  resultsCount: PropTypes.number.isRequired,
};

export default RiskFilters;

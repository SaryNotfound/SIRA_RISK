// ============================================================
// SIRA — useRiskFilters
// Hook para búsqueda, filtros y ordenamiento de riesgos
// ============================================================

import { useState, useMemo, useCallback } from 'react';

const DEFAULT_FILTERS = {
  category: '',
  phase: '',
  level: '',
  status: '',
  strategy: '',
};

const DEFAULT_SORT = {
  field: 'score',
  order: 'desc', // 'asc' | 'desc'
};

/**
 * Hook para filtrar, buscar y ordenar riesgos.
 * @param {Array} risks - Array de riesgos del contexto
 * @returns {Object} filteredRisks, handlers, estado de filtros
 */
export function useRiskFilters(risks = []) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [sort, setSort] = useState(DEFAULT_SORT);

  // ── Filtrado encadenado ───────────────────────────────────
  const filteredRisks = useMemo(() => {
    let result = [...risks];

    // 1. Búsqueda por texto (nombre, descripción, responsable, ID)
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      result = result.filter(r =>
        r.name?.toLowerCase().includes(term) ||
        r.description?.toLowerCase().includes(term) ||
        r.responsible?.toLowerCase().includes(term) ||
        r.id?.toLowerCase().includes(term) ||
        r.category?.toLowerCase().includes(term)
      );
    }

    // 2. Filtros por campo
    if (filters.category) {
      result = result.filter(r => r.category === filters.category);
    }
    if (filters.phase) {
      result = result.filter(r => r.phase === filters.phase);
    }
    if (filters.level) {
      result = result.filter(r => r.level === filters.level);
    }
    if (filters.status) {
      result = result.filter(r => r.status === filters.status);
    }
    if (filters.strategy) {
      result = result.filter(r => r.strategy === filters.strategy);
    }

    // 3. Ordenamiento
    result.sort((a, b) => {
      let aVal = a[sort.field];
      let bVal = b[sort.field];

      // Manejo de fechas
      if (sort.field === 'createdAt') {
        aVal = new Date(aVal).getTime();
        bVal = new Date(bVal).getTime();
      }

      // Manejo de strings
      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal?.toLowerCase() || '';
      }

      if (aVal < bVal) return sort.order === 'asc' ? -1 : 1;
      if (aVal > bVal) return sort.order === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [risks, searchTerm, filters, sort]);

  // ── Handlers ─────────────────────────────────────────────

  const setFilter = useCallback((field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
    setSearchTerm('');
  }, []);

  const setSortField = useCallback((field) => {
    setSort(prev => ({
      field,
      order: prev.field === field && prev.order === 'asc' ? 'desc' : 'asc',
    }));
  }, []);

  const resetSort = useCallback(() => {
    setSort(DEFAULT_SORT);
  }, []);

  // ── Estado de filtros activos ─────────────────────────────
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (searchTerm.trim()) count++;
    Object.values(filters).forEach(v => { if (v) count++; });
    return count;
  }, [searchTerm, filters]);

  const hasActiveFilters = activeFilterCount > 0;

  return {
    filteredRisks,
    searchTerm,
    setSearchTerm,
    filters,
    setFilter,
    clearFilters,
    sort,
    setSortField,
    resetSort,
    activeFilterCount,
    hasActiveFilters,
  };
}

export default useRiskFilters;

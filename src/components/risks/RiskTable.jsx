// ============================================================
// SIRA — RiskTable
// Tabla principal de riesgos con ordenamiento y acciones
// ============================================================

import { Eye, Pencil, Trash2, ChevronsUpDown, ChevronUp, ChevronDown } from 'lucide-react';
import { Badge, LEVEL_VARIANT_MAP, STATUS_VARIANT_MAP } from '@/components/common/Badge';
import { EmptyState } from '@/components/common/EmptyState';
import { getLevelStyle } from '@/utils/riskCalculations';
import { ShieldAlert } from 'lucide-react';
import PropTypes from 'prop-types';

const SortIcon = ({ field, currentSort }) => {
  if (currentSort.field !== field) return <ChevronsUpDown className="w-3 h-3 text-dark-600" />;
  return currentSort.order === 'asc'
    ? <ChevronUp className="w-3 h-3 text-primary-400" />
    : <ChevronDown className="w-3 h-3 text-primary-400" />;
};

const SortableHeader = ({ field, label, sort, onSort }) => (
  <th>
    <button
      onClick={() => onSort(field)}
      className="flex items-center gap-1 text-left hover:text-slate-100 transition-colors group"
      aria-label={`Ordenar por ${label}`}
    >
      {label}
      <SortIcon field={field} currentSort={sort} />
    </button>
  </th>
);

/**
 * Tabla de riesgos con columnas ordenables y acciones.
 * @param {Array} risks - Riesgos filtrados a mostrar
 * @param {Object} sort - Estado de ordenamiento {field, order}
 * @param {Function} onSort - Callback para cambiar ordenamiento
 * @param {Function} onView - Ver detalle
 * @param {Function} onEdit - Editar riesgo
 * @param {Function} onDelete - Eliminar riesgo
 */
export function RiskTable({ risks, sort, onSort, onView, onEdit, onDelete }) {
  if (risks.length === 0) {
    return (
      <div className="sira-card">
        <EmptyState
          icon={ShieldAlert}
          title="No se encontraron riesgos"
          description="Ajusta los filtros de búsqueda o crea un nuevo riesgo."
        />
      </div>
    );
  }

  return (
    <div className="sira-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="sira-table" aria-label="Registro de riesgos del proyecto">
          <thead>
            <tr>
              <SortableHeader field="id" label="ID" sort={sort} onSort={onSort} />
              <SortableHeader field="name" label="Nombre del Riesgo" sort={sort} onSort={onSort} />
              <SortableHeader field="category" label="Categoría" sort={sort} onSort={onSort} />
              <th className="hidden lg:table-cell">Fase</th>
              <SortableHeader field="probability" label="P" sort={sort} onSort={onSort} />
              <SortableHeader field="impact" label="I" sort={sort} onSort={onSort} />
              <SortableHeader field="score" label="Score" sort={sort} onSort={onSort} />
              <SortableHeader field="level" label="Nivel" sort={sort} onSort={onSort} />
              <th className="hidden md:table-cell">Estado</th>
              <th className="text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {risks.map((risk, idx) => {
              const levelStyle = getLevelStyle(risk.level);
              return (
                <tr
                  key={risk.id}
                  className="animate-fade-in cursor-pointer"
                  style={{ animationDelay: `${Math.min(idx * 30, 300)}ms` }}
                  onClick={() => onView(risk)}
                  aria-label={`Ver detalles de ${risk.name}`}
                >
                  {/* ID */}
                  <td onClick={e => e.stopPropagation()}>
                    <span className="text-xs font-mono bg-dark-700/60 text-dark-400 px-2 py-1 rounded">
                      {risk.id}
                    </span>
                  </td>

                  {/* Nombre */}
                  <td>
                    <p className="text-sm font-medium text-slate-100 max-w-[200px] truncate">
                      {risk.name}
                    </p>
                    <p className="text-xs text-dark-500 truncate max-w-[180px] hidden sm:block">
                      {risk.responsible}
                    </p>
                  </td>

                  {/* Categoría */}
                  <td>
                    <span className="text-xs text-dark-400">{risk.category}</span>
                  </td>

                  {/* Fase */}
                  <td className="hidden lg:table-cell">
                    <span className="text-xs text-dark-400 max-w-[100px] truncate block">
                      {risk.phase}
                    </span>
                  </td>

                  {/* P */}
                  <td>
                    <span className="text-sm font-semibold text-center block w-7">{risk.probability}</span>
                  </td>

                  {/* I */}
                  <td>
                    <span className="text-sm font-semibold text-center block w-7">{risk.impact}</span>
                  </td>

                  {/* Score */}
                  <td>
                    <span
                      className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-sm font-bold"
                      style={{ background: levelStyle.hexBg, color: levelStyle.hex }}
                      title={`Score: ${risk.score}/25`}
                    >
                      {risk.score}
                    </span>
                  </td>

                  {/* Nivel */}
                  <td>
                    <Badge
                      text={risk.level}
                      variant={LEVEL_VARIANT_MAP[risk.level] || 'neutral'}
                      dot
                    />
                  </td>

                  {/* Estado */}
                  <td className="hidden md:table-cell">
                    <Badge
                      text={risk.status}
                      variant={STATUS_VARIANT_MAP[risk.status] || 'neutral'}
                    />
                  </td>

                  {/* Acciones */}
                  <td onClick={e => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => onView(risk)}
                        className="btn-icon"
                        aria-label={`Ver detalles de ${risk.name}`}
                        title="Ver detalle"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onEdit(risk)}
                        className="btn-icon hover:text-primary-400"
                        aria-label={`Editar ${risk.name}`}
                        title="Editar"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDelete(risk)}
                        className="btn-icon hover:text-danger-400"
                        aria-label={`Eliminar ${risk.name}`}
                        title="Eliminar"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer con conteo */}
      <div className="px-4 py-3 border-t border-dark-700 flex items-center justify-between">
        <p className="text-xs text-dark-500">
          {risks.length} riesgo{risks.length !== 1 ? 's' : ''} mostrado{risks.length !== 1 ? 's' : ''}
        </p>
        <p className="text-xs text-dark-600">
          Click en una fila para ver detalles
        </p>
      </div>
    </div>
  );
}

RiskTable.propTypes = {
  risks: PropTypes.array.isRequired,
  sort: PropTypes.shape({ field: PropTypes.string, order: PropTypes.string }).isRequired,
  onSort: PropTypes.func.isRequired,
  onView: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default RiskTable;

// ============================================================
// SIRA — EmptyState
// Estado vacío con ilustración y CTA opcional
// ============================================================

import { Inbox } from 'lucide-react';
import PropTypes from 'prop-types';

/**
 * Componente de estado vacío.
 * @param {React.ElementType} icon - Icono a mostrar
 * @param {string} title - Título del estado vacío
 * @param {string} description - Descripción explicativa
 * @param {string} actionLabel - Texto del botón de acción
 * @param {Function} onAction - Callback del botón de acción
 */
export function EmptyState({
  icon: Icon = Inbox,
  title = 'Sin datos',
  description = 'No hay información para mostrar.',
  actionLabel,
  onAction,
}) {
  return (
    <div
      className="flex flex-col items-center justify-center py-16 px-6 text-center animate-fade-in"
      role="status"
      aria-label={title}
    >
      {/* Icono decorativo */}
      <div className="w-20 h-20 rounded-2xl bg-dark-700/50 border border-dark-600/50 flex items-center justify-center mb-5">
        <Icon className="w-9 h-9 text-dark-500" aria-hidden="true" />
      </div>

      {/* Texto */}
      <h3 className="text-base font-semibold text-dark-400 mb-2">{title}</h3>
      <p className="text-sm text-dark-500 max-w-xs leading-relaxed">{description}</p>

      {/* Acción opcional */}
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="btn-primary mt-5"
          aria-label={actionLabel}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

EmptyState.propTypes = {
  icon: PropTypes.elementType,
  title: PropTypes.string,
  description: PropTypes.string,
  actionLabel: PropTypes.string,
  onAction: PropTypes.func,
};

export default EmptyState;

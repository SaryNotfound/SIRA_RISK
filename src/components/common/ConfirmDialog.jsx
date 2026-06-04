// ============================================================
// SIRA — ConfirmDialog
// Diálogo de confirmación para acciones destructivas
// ============================================================

import { AlertTriangle, Trash2, XCircle } from 'lucide-react';
import { Modal } from './Modal';
import PropTypes from 'prop-types';

/**
 * Diálogo de confirmación reutilizable.
 * @param {boolean} isOpen - Visibilidad
 * @param {Function} onConfirm - Callback de confirmación
 * @param {Function} onCancel - Callback de cancelación
 * @param {string} title - Título del diálogo
 * @param {string} message - Mensaje descriptivo
 * @param {string} variant - 'danger' | 'warning'
 * @param {string} confirmLabel - Texto del botón de confirmar
 */
export function ConfirmDialog({
  isOpen,
  onConfirm,
  onCancel,
  title = '¿Estás seguro?',
  message = 'Esta acción no se puede deshacer.',
  variant = 'danger',
  confirmLabel = 'Confirmar',
}) {
  const isDanger = variant === 'danger';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onCancel}
      title=""
      size="sm"
      closeOnOverlay={false}
    >
      <div className="flex flex-col items-center text-center py-2">
        {/* Icono */}
        <div className={`
          w-14 h-14 rounded-2xl flex items-center justify-center mb-4
          ${isDanger ? 'bg-danger-500/15 border border-danger-500/20' : 'bg-warning-500/15 border border-warning-500/20'}
        `}>
          {isDanger
            ? <Trash2 className="w-7 h-7 text-danger-400" />
            : <AlertTriangle className="w-7 h-7 text-warning-400" />
          }
        </div>

        {/* Título */}
        <h3 className="text-lg font-semibold text-slate-100 mb-2">{title}</h3>

        {/* Mensaje */}
        <p className="text-sm text-dark-400 leading-relaxed max-w-xs">{message}</p>

        {/* Acciones */}
        <div className="flex gap-3 mt-6 w-full">
          <button
            onClick={onCancel}
            className="btn-secondary flex-1 justify-center"
            aria-label="Cancelar operación"
          >
            <XCircle className="w-4 h-4" />
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            className={`flex-1 justify-center font-medium px-4 py-2 rounded-lg transition-all duration-200 flex items-center gap-2 text-sm focus:outline-none focus:ring-2 ${
              isDanger
                ? 'bg-danger-600 hover:bg-danger-700 text-white focus:ring-danger-500/50'
                : 'bg-warning-500 hover:bg-warning-600 text-dark-900 focus:ring-warning-500/50'
            }`}
            aria-label={confirmLabel}
          >
            {isDanger ? <Trash2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
            {confirmLabel}
          </button>
        </div>
      </div>
    </Modal>
  );
}

ConfirmDialog.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onConfirm: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  title: PropTypes.string,
  message: PropTypes.string,
  variant: PropTypes.oneOf(['danger', 'warning']),
  confirmLabel: PropTypes.string,
};

export default ConfirmDialog;

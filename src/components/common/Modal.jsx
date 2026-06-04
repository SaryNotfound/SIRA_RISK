// ============================================================
// SIRA — Modal
// Modal reutilizable con overlay, animación y accesibilidad
// ============================================================

import { useEffect, useRef, useCallback } from 'react';
import { X } from 'lucide-react';
import PropTypes from 'prop-types';

const SIZE_CLASSES = {
  sm: 'max-w-md',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
  full: 'max-w-6xl',
};

/**
 * Modal reutilizable con overlay.
 * @param {boolean} isOpen - Visibilidad del modal
 * @param {Function} onClose - Callback para cerrar
 * @param {string} title - Título del modal
 * @param {string} size - Tamaño: 'sm'|'md'|'lg'|'xl'|'full'
 * @param {React.ReactNode} children - Contenido del modal
 * @param {boolean} closeOnOverlay - Cerrar al hacer click fuera
 */
export function Modal({
  isOpen,
  onClose,
  title,
  size = 'md',
  children,
  closeOnOverlay = true,
  footer,
}) {
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);

  // Cerrar con Escape
  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
      // Focus en el botón de cierre
      setTimeout(() => closeButtonRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-overlay"
      onClick={closeOnOverlay ? onClose : undefined}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        ref={modalRef}
        className={`
          w-full ${SIZE_CLASSES[size] || SIZE_CLASSES.md}
          bg-dark-800 border border-dark-700 rounded-2xl shadow-2xl
          flex flex-col max-h-[90vh]
          animate-slide-in-up
        `}
        onClick={(e) => e.stopPropagation()}
        role="document"
      >
        {/* Header del modal */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-dark-700 flex-shrink-0">
          <h2
            id="modal-title"
            className="text-lg font-semibold text-slate-100 truncate pr-4"
          >
            {title}
          </h2>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="btn-icon flex-shrink-0"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Contenido con scroll */}
        <div className="flex-1 overflow-y-auto scroll-area px-6 py-4">
          {children}
        </div>

        {/* Footer opcional */}
        {footer && (
          <div className="px-6 py-4 border-t border-dark-700 flex-shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

Modal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
  size: PropTypes.oneOf(['sm', 'md', 'lg', 'xl', 'full']),
  children: PropTypes.node,
  closeOnOverlay: PropTypes.bool,
  footer: PropTypes.node,
};

export default Modal;

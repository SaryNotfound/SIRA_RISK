// ============================================================
// SIRA — Tooltip
// Tooltip elegante con portal y posicionamiento automático
// ============================================================

import { useState, useRef, useCallback } from 'react';
import { HelpCircle } from 'lucide-react';
import PropTypes from 'prop-types';

/**
 * Tooltip educativo con contenido rico (texto + tabla opcional).
 *
 * @param {React.ReactNode} children  - Trigger element (si no se usa iconOnly)
 * @param {React.ReactNode} content   - Contenido del tooltip (JSX o string)
 * @param {'top'|'bottom'|'left'|'right'} placement - Posición preferida
 * @param {boolean} iconOnly          - Mostrar sólo el icono ? de ayuda
 * @param {string}  className         - Clases extra en el wrapper
 */
export function Tooltip({
  children,
  content,
  placement = 'top',
  iconOnly = false,
  className = '',
}) {
  const [visible, setVisible] = useState(false);
  const wrapperRef = useRef(null);

  const show = useCallback(() => setVisible(true), []);
  const hide = useCallback(() => setVisible(false), []);

  const placementClasses = {
    top:    'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left:   'right-full top-1/2 -translate-y-1/2 mr-2',
    right:  'left-full top-1/2 -translate-y-1/2 ml-2',
  };

  const arrowClasses = {
    top:    'top-full left-1/2 -translate-x-1/2 border-t-dark-700 border-x-transparent border-b-transparent',
    bottom: 'bottom-full left-1/2 -translate-x-1/2 border-b-dark-700 border-x-transparent border-t-transparent',
    left:   'left-full top-1/2 -translate-y-1/2 border-l-dark-700 border-y-transparent border-r-transparent',
    right:  'right-full top-1/2 -translate-y-1/2 border-r-dark-700 border-y-transparent border-l-transparent',
  };

  return (
    <span
      ref={wrapperRef}
      className={`relative inline-flex items-center ${className}`}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {/* Trigger */}
      {iconOnly ? (
        <button
          type="button"
          className="ml-1.5 text-dark-500 hover:text-primary-400 transition-colors duration-150 focus:outline-none focus:ring-1 focus:ring-primary-500/50 rounded"
          aria-label="Mostrar ayuda"
          tabIndex={0}
        >
          <HelpCircle className="w-3.5 h-3.5" />
        </button>
      ) : (
        children
      )}

      {/* Tooltip popup */}
      {visible && content && (
        <div
          className={`
            absolute z-[100] w-64 max-w-xs
            bg-dark-700 border border-dark-600
            rounded-xl shadow-xl p-3
            text-xs text-dark-300 leading-relaxed
            pointer-events-none
            animate-fade-in
            ${placementClasses[placement] || placementClasses.top}
          `}
          role="tooltip"
        >
          {content}
          {/* Arrow */}
          <span
            className={`absolute w-0 h-0 border-4 ${arrowClasses[placement] || arrowClasses.top}`}
          />
        </div>
      )}
    </span>
  );
}

Tooltip.propTypes = {
  children: PropTypes.node,
  content: PropTypes.node.isRequired,
  placement: PropTypes.oneOf(['top', 'bottom', 'left', 'right']),
  iconOnly: PropTypes.bool,
  className: PropTypes.string,
};

export default Tooltip;

// ============================================================
// SIRA — Breadcrumbs
// Navegación contextual basada en la ruta actual
// ============================================================

import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const ROUTE_MAP = {
  '': { label: 'Inicio', icon: Home },
  'risks': { label: 'Gestión de Riesgos' },
  'control-center': { label: 'Centro de Control' },
};

/**
 * Genera breadcrumbs automáticos según la ruta.
 */
export function Breadcrumbs() {
  const location = useLocation();
  const segments = location.pathname.split('/').filter(Boolean);

  const crumbs = [
    { label: 'Inicio', path: '/', isHome: true },
    ...segments.map((seg, idx) => ({
      label: ROUTE_MAP[seg]?.label || seg,
      path: '/' + segments.slice(0, idx + 1).join('/'),
      isHome: false,
    })),
  ];

  if (crumbs.length <= 1) return null;

  return (
    <nav aria-label="Migas de pan" className="flex items-center gap-1 mb-0.5">
      {crumbs.map((crumb, idx) => (
        <span key={crumb.path} className="flex items-center gap-1">
          {idx > 0 && (
            <ChevronRight className="w-3 h-3 text-dark-600 flex-shrink-0" aria-hidden="true" />
          )}
          {idx < crumbs.length - 1 ? (
            <Link
              to={crumb.path}
              className="text-xs text-dark-500 hover:text-primary-400 transition-colors duration-150 flex items-center gap-1"
            >
              {crumb.isHome && <Home className="w-3 h-3" aria-hidden="true" />}
              {crumb.label}
            </Link>
          ) : (
            <span
              className="text-xs text-primary-400 font-medium flex items-center gap-1"
              aria-current="page"
            >
              {crumb.isHome && <Home className="w-3 h-3" aria-hidden="true" />}
              {crumb.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}

export default Breadcrumbs;

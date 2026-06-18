// ============================================================
// SIRA — Header v2
// Barra superior con breadcrumbs, KPIs inline y controls
// ============================================================

import { useLocation } from 'react-router-dom';
import { Breadcrumbs } from './Breadcrumbs';
import { useRisk } from '@/context/RiskContext';
import { clearSiraStorage } from '@/services/storageService';
import { RotateCcw } from 'lucide-react';
import PropTypes from 'prop-types';

const PAGE_TITLES = {
  '/':               { title: 'Dashboard Ejecutivo',  subtitle: 'Resumen general del proyecto' },
  '/risks':          { title: 'Gestión de Riesgos',    subtitle: 'Administración del registro' },
  '/control-center': { title: 'Centro de Control',     subtitle: 'Matriz 5×5 y monitoreo' },
};

/**
 * Header superior de la aplicación.
 * @param {Function} onMenuToggle - Abre el drawer en mobile
 * @param {boolean}  collapsed    - Si el sidebar está colapsado
 */
export function Header({ onMenuToggle, collapsed }) {
  const location  = useLocation();
  const { risks } = useRisk();
  const pageInfo  = PAGE_TITLES[location.pathname] || PAGE_TITLES['/'];

  const criticalCount  = risks.filter(r => r.level === 'Crítico').length;
  const highCount      = risks.filter(r => r.level === 'Alto').length;
  const trackingCount  = risks.filter(r => r.status === 'En Seguimiento').length;

  const handleReset = () => {
    if (window.confirm('¿Deseas restablecer la base de datos de SIRA a los valores iniciales? Esto cargará todos los controles predefinidos.')) {
      clearSiraStorage();
      window.location.reload();
    }
  };

  return (
    <header
      className="sticky top-0 z-20 h-16 bg-dark-800/95 backdrop-blur-md border-b border-dark-700
                 flex items-center px-4 md:px-6 gap-4 shrink-0"
      role="banner"
    >
      {/* Breadcrumbs + Título */}
      <div className="flex-1 min-w-0">
        <Breadcrumbs />
        <h1 className="text-sm font-semibold text-slate-100 leading-tight truncate hidden sm:block">
          {pageInfo.title}
          <span className="text-dark-500 font-normal text-xs ml-2 hidden lg:inline">
            — {pageInfo.subtitle}
          </span>
        </h1>
      </div>

      {/* Pills de estado derecha */}
      <div className="flex items-center gap-2 flex-shrink-0">

        {/* Críticos */}
        {criticalCount > 0 && (
          <span
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg
                       bg-danger-500/10 border border-danger-500/20 text-danger-400 text-xs font-semibold"
            title={`${criticalCount} riesgo${criticalCount !== 1 ? 's' : ''} crítico${criticalCount !== 1 ? 's' : ''}`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-danger-500 animate-pulse" />
            {criticalCount} Crítico{criticalCount !== 1 ? 's' : ''}
          </span>
        )}

        {/* En Seguimiento */}
        {trackingCount > 0 && (
          <span
            className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg
                       bg-warning-500/10 border border-warning-500/20 text-warning-400 text-xs font-semibold"
            title={`${trackingCount} riesgo${trackingCount !== 1 ? 's' : ''} en seguimiento`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-warning-500" />
            {trackingCount} Seguim.
          </span>
        )}

        {/* Estado del sistema */}
        <span
          className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg
                     bg-success-500/10 border border-success-500/20 text-success-400 text-xs font-semibold"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-success-500 animate-pulse" />
          Sistema Activo
        </span>

        {/* Botón de Restablecer */}
        <button
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg
                     bg-dark-700 hover:bg-dark-600 border border-dark-600 hover:border-dark-500 text-dark-400 hover:text-slate-100 text-xs font-semibold transition-all duration-200 cursor-pointer"
          title="Restablecer base de datos inicial con controles predefinidos"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Restablecer
        </button>

        {/* Proyecto info */}
        <div className="hidden xl:block text-right pl-2 border-l border-dark-700">
          <p className="text-[10px] text-dark-600 leading-none">Proyecto</p>
          <p className="text-xs text-dark-400 font-medium leading-tight max-w-[160px] truncate">
            Salas de Cine · Barranquilla
          </p>
        </div>
      </div>
    </header>
  );
}

Header.propTypes = {
  onMenuToggle: PropTypes.func.isRequired,
  collapsed: PropTypes.bool,
};

export default Header;

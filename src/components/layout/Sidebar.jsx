// ============================================================
// SIRA — Sidebar
// Navegación lateral colapsable con responsive
// ============================================================

import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  ShieldAlert,
  Radar,
  ChevronLeft,
  ChevronRight,
  Shield,
  X,
} from 'lucide-react';
import PropTypes from 'prop-types';

const NAV_ITEMS = [
  {
    path: '/',
    label: 'Dashboard',
    shortLabel: 'Dash',
    icon: LayoutDashboard,
    description: 'Vista general del proyecto',
    end: true,
  },
  {
    path: '/risks',
    label: 'Gestión de Riesgos',
    shortLabel: 'Riesgos',
    icon: ShieldAlert,
    description: 'Administrar riesgos del proyecto',
  },
  {
    path: '/control-center',
    label: 'Centro de Control',
    shortLabel: 'Control',
    icon: Radar,
    description: 'Matriz y monitoreo',
  },
];

/**
 * Sidebar de navegación lateral.
 * @param {boolean} collapsed - Si la sidebar está colapsada (solo iconos)
 * @param {boolean} mobileOpen - Si la sidebar está abierta en mobile
 * @param {Function} onToggleCollapse - Toggle collapsed/expanded
 * @param {Function} onCloseMobile - Cierra el drawer en mobile
 */
export function Sidebar({ collapsed, mobileOpen, onToggleCollapse, onCloseMobile }) {
  const location = useLocation();

  return (
    <>
      {/* Overlay Mobile */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-dark-950/70 backdrop-blur-sm z-30 md:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`
          sidebar flex flex-col h-screen bg-dark-800 border-r border-dark-700
          fixed top-0 left-0 z-40
          transition-all duration-250 ease-in-out
          ${collapsed ? 'w-[72px]' : 'w-[260px]'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
        aria-label="Navegación principal"
      >
        {/* Header del sidebar */}
        <div className={`
          flex items-center h-16 border-b border-dark-700 px-4 flex-shrink-0
          ${collapsed ? 'justify-center' : 'justify-between'}
        `}>
          {!collapsed && (
            <div className="flex items-center gap-2.5 min-w-0">
              {/* Logo */}
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center flex-shrink-0 shadow-glow-primary">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <span className="text-white font-bold text-base tracking-tight block leading-tight">SIRA</span>
                <span className="text-dark-400 text-[10px] leading-tight block truncate">Gestión de Riesgos</span>
              </div>
            </div>
          )}

          {collapsed && (
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center shadow-glow-primary">
              <Shield className="w-4 h-4 text-white" />
            </div>
          )}

          {/* Botón cerrar mobile */}
          {!collapsed && mobileOpen && (
            <button
              onClick={onCloseMobile}
              className="btn-icon md:hidden flex-shrink-0"
              aria-label="Cerrar menú"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          {/* Botón colapsar desktop */}
          {!mobileOpen && (
            <button
              onClick={onToggleCollapse}
              className="btn-icon hidden md:flex flex-shrink-0"
              aria-label={collapsed ? 'Expandir sidebar' : 'Colapsar sidebar'}
              title={collapsed ? 'Expandir' : 'Colapsar'}
            >
              {collapsed
                ? <ChevronRight className="w-4 h-4" />
                : <ChevronLeft className="w-4 h-4" />
              }
            </button>
          )}
        </div>

        {/* Sección de Navegación */}
        {!collapsed && (
          <div className="px-3 pt-4 pb-1">
            <span className="text-[10px] font-semibold text-dark-500 uppercase tracking-widest px-2">
              Módulos
            </span>
          </div>
        )}

        {/* Navegación */}
        <nav className="flex-1 px-3 py-2 overflow-y-auto scroll-area" role="navigation">
          <ul className="space-y-1" role="list">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = item.end
                ? location.pathname === item.path
                : location.pathname.startsWith(item.path);

              return (
                <li key={item.path} role="listitem">
                  <NavLink
                    to={item.path}
                    end={item.end}
                    onClick={onCloseMobile}
                    className={({ isActive: navActive }) => `
                      flex items-center rounded-xl transition-all duration-200 group relative
                      ${collapsed ? 'justify-center p-3' : 'gap-3 px-3 py-2.5'}
                      ${(navActive && item.end) || (!item.end && location.pathname.startsWith(item.path))
                        ? 'bg-primary-500/15 text-primary-400 border border-primary-500/20'
                        : 'text-dark-400 hover:text-slate-100 hover:bg-dark-700/60 border border-transparent'
                      }
                    `}
                    aria-label={item.label}
                    title={collapsed ? item.label : undefined}
                  >
                    {/* Indicador activo */}
                    {isActive && !collapsed && (
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-primary-500 rounded-r-full" />
                    )}

                    <Icon className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 group-hover:scale-110 ${isActive ? 'text-primary-400' : ''}`} />

                    {!collapsed && (
                      <div className="min-w-0 flex-1">
                        <span className="block text-sm font-medium leading-tight">{item.label}</span>
                        <span className="block text-[11px] text-dark-500 leading-tight mt-0.5">{item.description}</span>
                      </div>
                    )}

                    {/* Tooltip en modo colapsado */}
                    {collapsed && (
                      <div className="
                        absolute left-full ml-3 px-3 py-1.5 rounded-lg text-sm
                        bg-dark-700 text-slate-100 border border-dark-600
                        shadow-lg whitespace-nowrap
                        opacity-0 invisible group-hover:opacity-100 group-hover:visible
                        transition-all duration-200 pointer-events-none z-50
                      ">
                        {item.label}
                        <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-dark-700" />
                      </div>
                    )}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer del sidebar */}
        <div className={`
          border-t border-dark-700 p-3 flex-shrink-0
          ${collapsed ? 'flex justify-center' : ''}
        `}>
          {!collapsed ? (
            <div className="px-1">
              <p className="text-[10px] text-dark-600 leading-tight">
                <span className="text-dark-500 font-medium">SIRA</span> v1.0 — Sistema de Gestión de Riesgos
              </p>
              <p className="text-[10px] text-dark-600 mt-0.5">
                Proyecto: Salas de Cine Barranquilla
              </p>
            </div>
          ) : (
            <div className="w-2 h-2 rounded-full bg-success-500 animate-pulse" title="Sistema activo" />
          )}
        </div>
      </aside>
    </>
  );
}

Sidebar.propTypes = {
  collapsed: PropTypes.bool.isRequired,
  mobileOpen: PropTypes.bool.isRequired,
  onToggleCollapse: PropTypes.func.isRequired,
  onCloseMobile: PropTypes.func.isRequired,
};

export default Sidebar;

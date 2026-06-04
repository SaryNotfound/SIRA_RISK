// ============================================================
// SIRA — MobileNav
// Navegación inferior / drawer para dispositivos móviles
// ============================================================

import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, ShieldAlert, Radar, X, Shield, Menu,
} from 'lucide-react';
import PropTypes from 'prop-types';

const NAV_ITEMS = [
  { path: '/',               label: 'Dashboard',        icon: LayoutDashboard, end: true },
  { path: '/risks',          label: 'Riesgos',          icon: ShieldAlert },
  { path: '/control-center', label: 'Control',          icon: Radar },
];

/**
 * Drawer lateral moderno para mobile/tablet.
 * Se muestra cuando isOpen = true.
 */
export function MobileDrawer({ isOpen, onClose }) {
  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-dark-950/80 backdrop-blur-sm z-40 md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Drawer */}
      <div
        className={`
          fixed top-0 left-0 h-full w-72 z-50 md:hidden
          bg-dark-800 border-r border-dark-700
          flex flex-col
          transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
        role="dialog"
        aria-label="Menú de navegación"
        aria-modal="true"
      >
        {/* Header del drawer */}
        <div className="flex items-center justify-between h-16 px-5 border-b border-dark-700 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center shadow-glow-primary">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-white font-bold text-sm leading-tight">SIRA</p>
              <p className="text-dark-500 text-[10px] leading-tight">Gestión de Riesgos</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="btn-icon"
            aria-label="Cerrar menú"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sección */}
        <div className="px-4 pt-5 pb-2">
          <span className="text-[10px] font-semibold text-dark-600 uppercase tracking-widest px-2">
            Módulos
          </span>
        </div>

        {/* Nav items */}
        <nav className="flex-1 px-3 space-y-1 overflow-y-auto" role="navigation">
          {NAV_ITEMS.map(item => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) => `
                  flex items-center gap-3.5 px-4 py-3 rounded-xl border transition-all duration-200
                  ${isActive
                    ? 'bg-primary-500/15 border-primary-500/25 text-primary-400'
                    : 'border-transparent text-dark-400 hover:bg-dark-700 hover:text-slate-100'}
                `}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span className="font-medium text-sm">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-dark-700 flex-shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-success-500 animate-pulse" />
            <p className="text-xs text-dark-500">
              SIRA v1.0 — Sistema activo
            </p>
          </div>
          <p className="text-[10px] text-dark-600 mt-1 pl-4">
            Salas de Cine · Barranquilla
          </p>
        </div>
      </div>
    </>
  );
}

MobileDrawer.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

/**
 * Barra de navegación inferior para mobile (tabs).
 * Visible sólo en pantallas < md.
 */
export function MobileBottomNav({ onOpenDrawer }) {
  const location = useLocation();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-30 md:hidden bg-dark-800/95 backdrop-blur-md border-t border-dark-700"
      role="navigation"
      aria-label="Navegación principal"
    >
      <div className="flex items-center">
        {/* Hamburger */}
        <button
          onClick={onOpenDrawer}
          className="flex flex-col items-center justify-center py-3 px-4 flex-shrink-0 text-dark-500 hover:text-slate-100 transition-colors"
          aria-label="Abrir menú"
        >
          <Menu className="w-5 h-5" />
          <span className="text-[9px] mt-0.5 font-medium">Menú</span>
        </button>

        {/* Divider */}
        <div className="w-px h-8 bg-dark-700" />

        {/* Nav tabs */}
        {NAV_ITEMS.map(item => {
          const Icon = item.icon;
          const isActive = item.end
            ? location.pathname === item.path
            : location.pathname.startsWith(item.path);

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className="flex-1 flex flex-col items-center justify-center py-2.5 transition-all duration-200 relative"
              aria-label={item.label}
            >
              {isActive && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-0.5 bg-primary-500 rounded-b-full" />
              )}
              <Icon
                className={`w-5 h-5 transition-all duration-200 ${isActive ? 'text-primary-400 scale-110' : 'text-dark-500'}`}
              />
              <span className={`text-[9px] mt-0.5 font-semibold transition-colors ${isActive ? 'text-primary-400' : 'text-dark-600'}`}>
                {item.label}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}

MobileBottomNav.propTypes = {
  onOpenDrawer: PropTypes.func.isRequired,
};

export default MobileDrawer;

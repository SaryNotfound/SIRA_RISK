// ============================================================
// SIRA — MainLayout v2
// Desktop: sidebar lateral | Mobile: bottom nav + drawer
// ============================================================

import { useState, useCallback } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { MobileDrawer, MobileBottomNav } from './MobileNav';
import PropTypes from 'prop-types';

/**
 * Layout principal de la aplicación.
 *
 * Desktop (≥ md): Sidebar colapsable + Header sticky + contenido
 * Mobile/Tablet:  Bottom nav tabs + Drawer lateral + Header compacto
 */
export function MainLayout({ children }) {
  const [collapsed, setCollapsed]       = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const toggleCollapse  = useCallback(() => setCollapsed(p => !p), []);
  const openDrawer      = useCallback(() => setMobileDrawerOpen(true), []);
  const closeDrawer     = useCallback(() => setMobileDrawerOpen(false), []);

  return (
    <div className="layout-container gradient-bg">

      {/* ── DESKTOP: Sidebar lateral ── */}
      <Sidebar
        collapsed={collapsed}
        mobileOpen={false}       /* El sidebar desktop nunca necesita el modo mobile */
        onToggleCollapse={toggleCollapse}
        onCloseMobile={closeDrawer}
      />

      {/* ── MOBILE: Drawer lateral moderno ── */}
      <MobileDrawer isOpen={mobileDrawerOpen} onClose={closeDrawer} />

      {/* ── Área principal ── */}
      <div
        className={`
          main-content flex flex-col min-h-screen
          transition-all duration-250 ease-in-out
          md:ml-[260px]
          ${collapsed ? 'md:ml-[72px]' : 'md:ml-[260px]'}
        `}
      >
        {/* Header — pasa openDrawer sólo para el botón hamburguesa en mobile */}
        <Header onMenuToggle={openDrawer} collapsed={collapsed} />

        {/* Contenido de la ruta activa */}
        <main
          className="flex-1 p-4 md:p-6 overflow-x-hidden pb-20 md:pb-6"
          id="main-content"
          role="main"
          aria-label="Contenido principal"
        >
          {children || <Outlet />}
        </main>
      </div>

      {/* ── MOBILE: Bottom navigation tabs ── */}
      <MobileBottomNav onOpenDrawer={openDrawer} />
    </div>
  );
}

MainLayout.propTypes = {
  children: PropTypes.node,
};

export default MainLayout;

// ============================================================
// SIRA — AppRouter
// Configuración de rutas con React Router DOM
// ============================================================

import { Routes, Route, Navigate } from 'react-router-dom';
import { DashboardPage } from '@/pages/Dashboard/DashboardPage';
import { RiskManagementPage } from '@/pages/RiskManagement/RiskManagementPage';
import { ControlCenterPage } from '@/pages/ControlCenter/ControlCenterPage';

/**
 * Configuración central de rutas de SIRA.
 * - / → Dashboard
 * - /risks → Gestión de Riesgos
 * - /control-center → Centro de Control
 * - * → Redirige a /
 */
export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/risks" element={<RiskManagementPage />} />
      <Route path="/control-center" element={<ControlCenterPage />} />
      {/* Fallback: redirige rutas desconocidas al dashboard */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRouter;

// ============================================================
// SIRA — ControlCenterPage
// Centro de Control: Matriz + Monitoreo con tabs
// ============================================================

import { useState, useCallback } from 'react';
import { useRisk } from '@/context/RiskContext';
import { useRiskCalculations } from '@/hooks/useRiskCalculations';
import { RiskMatrix } from '@/components/matrix/RiskMatrix';
import { MonitoringTable } from '@/components/monitoring/MonitoringTable';
import { RiskDetail } from '@/components/risks/RiskDetail';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { Radar, Grid3X3, ClipboardList } from 'lucide-react';

const TABS = [
  { id: 'matrix', label: 'Matriz de Riesgos 5×5', icon: Grid3X3 },
  { id: 'monitoring', label: 'Plan de Monitoreo', icon: ClipboardList },
];

/**
 * Página Centro de Control con tabs para Matriz y Monitoreo.
 */
export function ControlCenterPage() {
  const { risks, isLoaded, addFollowUp, addControl, updateControl, deleteControl } = useRisk();
  const { monitoringData } = useRiskCalculations(risks);
  const [activeTab, setActiveTab] = useState('matrix');
  const [viewRisk, setViewRisk] = useState(null);

  const handleRiskClick = useCallback((risk) => {
    setViewRisk(risk);
  }, []);

  const handleAddFollowUp = useCallback((riskId, followUpData) => {
    addFollowUp(riskId, followUpData);
    const updated = risks.find(r => r.id === riskId);
    if (updated) setViewRisk(updated);
  }, [addFollowUp, risks]);

  const handleAddControl = useCallback((riskId, controlData) => {
    addControl(riskId, controlData);
    const updated = risks.find(r => r.id === riskId);
    if (updated) setViewRisk(updated);
  }, [addControl, risks]);

  const handleUpdateControl = useCallback((riskId, controlData) => {
    updateControl(riskId, controlData);
    const updated = risks.find(r => r.id === riskId);
    if (updated) setViewRisk(updated);
  }, [updateControl, risks]);

  const handleDeleteControl = useCallback((riskId, controlId) => {
    deleteControl(riskId, controlId);
    const updated = risks.find(r => r.id === riskId);
    if (updated) setViewRisk(updated);
  }, [deleteControl, risks]);

  // Riesgo actualizado en tiempo real
  const currentViewRisk = viewRisk
    ? risks.find(r => r.id === viewRisk.id) || viewRisk
    : null;

  if (!isLoaded) {
    return <LoadingSpinner variant="center" size="lg" label="Cargando centro de control..." />;
  }

  return (
    <div className="space-y-5 animate-fade-in">

      {/* ── Encabezado ── */}
      <div>
        <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
          <Radar className="w-5 h-5 text-primary-400" aria-hidden="true" />
          Centro de Control
        </h2>
        <p className="text-sm text-dark-500 mt-0.5">
          Visualización matricial y plan de monitoreo de riesgos
        </p>
      </div>

      {/* ── Tabs ── */}
      <div
        className="flex gap-1 p-1 bg-dark-800 border border-dark-700 rounded-xl w-fit"
        role="tablist"
        aria-label="Secciones del centro de control"
      >
        {TABS.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={`tab-panel-${tab.id}`}
              id={`tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
                transition-all duration-200
                ${activeTab === tab.id
                  ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30'
                  : 'text-dark-400 hover:text-slate-100 hover:bg-dark-700'
                }
              `}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.id === 'matrix' ? 'Matriz' : 'Monitoreo'}</span>
            </button>
          );
        })}
      </div>

      {/* ── Contenido de tabs ── */}
      <div
        role="tabpanel"
        id={`tab-panel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
      >
        {activeTab === 'matrix' && (
          <RiskMatrix
            risks={risks}
            onRiskClick={handleRiskClick}
          />
        )}

        {activeTab === 'monitoring' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-dark-500">
                {monitoringData.length} riesgo{monitoringData.length !== 1 ? 's' : ''} en seguimiento activo
              </p>
            </div>
            <MonitoringTable
              monitoringData={monitoringData}
              onAddFollowUp={handleAddFollowUp}
            />
          </div>
        )}
      </div>

      {/* ── Modal: Detalle del riesgo (desde matriz) ── */}
      <RiskDetail
        isOpen={Boolean(viewRisk)}
        risk={currentViewRisk}
        onClose={() => setViewRisk(null)}
        onAddFollowUp={handleAddFollowUp}
        onAddControl={handleAddControl}
        onUpdateControl={handleUpdateControl}
        onDeleteControl={handleDeleteControl}
      />
    </div>
  );
}

export default ControlCenterPage;

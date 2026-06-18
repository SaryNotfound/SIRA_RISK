// ============================================================
// SIRA — RiskManagementPage
// Página completa de gestión de riesgos
// ============================================================

import { useState, useCallback } from 'react';
import { useRisk } from '@/context/RiskContext';
import { useRiskFilters } from '@/hooks/useRiskFilters';
import { RiskTable } from '@/components/risks/RiskTable';
import { RiskFilters } from '@/components/risks/RiskFilters';
import { RiskForm } from '@/components/risks/RiskForm';
import { RiskDetail } from '@/components/risks/RiskDetail';
import { Modal } from '@/components/common/Modal';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { PlusCircle, ShieldAlert } from 'lucide-react';

/**
 * Página de gestión completa del registro de riesgos.
 */
export function RiskManagementPage() {
  const { risks, isLoaded, addRisk, updateRisk, deleteRisk, addFollowUp, addControl, updateControl, deleteControl } = useRisk();

  const {
    filteredRisks, searchTerm, setSearchTerm,
    filters, setFilter, clearFilters, sort, setSortField,
    activeFilterCount,
  } = useRiskFilters(risks);

  // Estados de UI
  const [createOpen, setCreateOpen] = useState(false);
  const [editRisk, setEditRisk] = useState(null);
  const [viewRisk, setViewRisk] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // ── Handlers ──────────────────────────────────────────────
  const handleCreate = useCallback((data) => {
    addRisk(data);
    setCreateOpen(false);
  }, [addRisk]);

  const handleEdit = useCallback((data) => {
    updateRisk(data);
    setEditRisk(null);
  }, [updateRisk]);

  const handleDeleteConfirm = useCallback(() => {
    if (deleteTarget) {
      deleteRisk(deleteTarget.id);
      setDeleteTarget(null);
      // Si el riesgo eliminado estaba en vista, cerrarla
      if (viewRisk?.id === deleteTarget.id) setViewRisk(null);
    }
  }, [deleteTarget, deleteRisk, viewRisk]);

  const handleAddFollowUp = useCallback((riskId, followUpData) => {
    addFollowUp(riskId, followUpData);
    // Actualizar viewRisk con datos frescos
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

  // Actualizar viewRisk cuando cambia el array de riesgos
  const currentViewRisk = viewRisk
    ? risks.find(r => r.id === viewRisk.id) || viewRisk
    : null;

  if (!isLoaded) return <LoadingSpinner variant="center" size="lg" label="Cargando riesgos..." />;

  return (
    <div className="space-y-5 animate-fade-in">

      {/* ── Encabezado ── */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-primary-400" aria-hidden="true" />
            Gestión de Riesgos
          </h2>
          <p className="text-sm text-dark-500 mt-0.5">
            {risks.length} riesgos registrados · {filteredRisks.length} mostrados
          </p>
        </div>
        <button
          onClick={() => setCreateOpen(true)}
          className="btn-primary"
          id="btn-create-risk"
          aria-label="Crear nuevo riesgo"
        >
          <PlusCircle className="w-4 h-4" />
          Nuevo Riesgo
        </button>
      </div>

      {/* ── Filtros ── */}
      <RiskFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        filters={filters}
        onFilterChange={setFilter}
        onClearFilters={clearFilters}
        activeFilterCount={activeFilterCount}
        resultsCount={filteredRisks.length}
      />

      {/* ── Tabla ── */}
      <RiskTable
        risks={filteredRisks}
        sort={sort}
        onSort={setSortField}
        onView={(risk) => setViewRisk(risk)}
        onEdit={(risk) => setEditRisk(risk)}
        onDelete={(risk) => setDeleteTarget(risk)}
      />

      {/* ── Modal: Crear Riesgo ── */}
      <Modal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Crear Nuevo Riesgo"
        size="lg"
      >
        <RiskForm
          onSubmit={handleCreate}
          onCancel={() => setCreateOpen(false)}
          isEdit={false}
        />
      </Modal>

      {/* ── Modal: Editar Riesgo ── */}
      <Modal
        isOpen={Boolean(editRisk)}
        onClose={() => setEditRisk(null)}
        title={`Editar: ${editRisk?.name || ''}`}
        size="lg"
      >
        <RiskForm
          initialData={editRisk}
          onSubmit={handleEdit}
          onCancel={() => setEditRisk(null)}
          isEdit
        />
      </Modal>

      {/* ── Modal: Ver Detalle ── */}
      <RiskDetail
        isOpen={Boolean(viewRisk)}
        risk={currentViewRisk}
        onClose={() => setViewRisk(null)}
        onAddFollowUp={handleAddFollowUp}
        onAddControl={handleAddControl}
        onUpdateControl={handleUpdateControl}
        onDeleteControl={handleDeleteControl}
      />

      {/* ── Diálogo: Confirmar Eliminación ── */}
      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
        title="¿Eliminar este riesgo?"
        message={`Estás a punto de eliminar el riesgo "${deleteTarget?.name}". Esta acción no se puede deshacer y se perderá el historial de seguimientos.`}
        variant="danger"
        confirmLabel="Eliminar Riesgo"
      />
    </div>
  );
}

export default RiskManagementPage;

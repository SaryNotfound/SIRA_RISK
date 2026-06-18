// ============================================================
// SIRA — ControlList
// Lista de controles de un riesgo con acciones (editar/eliminar)
// ============================================================

import { useState } from 'react';
import { ShieldCheck, Edit2, Trash2, Calendar, User } from 'lucide-react';
import { Badge } from '@/components/common/Badge';
import { EmptyState } from '@/components/common/EmptyState';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { ControlForm } from './ControlForm';
import { getMaturityStyle, getControlStatusStyle } from '@/utils/controlCalculations';
import { formatDate } from '@/utils/formatters';
import PropTypes from 'prop-types';

export function ControlList({ controls, onAdd, onUpdate, onDelete }) {
  const [showForm, setShowForm] = useState(false);
  const [editingControl, setEditingControl] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const handleCreate = (data) => {
    onAdd(data);
    setShowForm(false);
  };

  const handleUpdate = (data) => {
    onUpdate(data);
    setEditingControl(null);
  };

  const handleDeleteConfirm = () => {
    if (deletingId) {
      onDelete(deletingId);
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-primary-400" />
          Controles Implementados ({controls?.length || 0})
        </h3>
        {(!showForm && !editingControl) && (
          <button onClick={() => setShowForm(true)} className="btn-primary text-xs py-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            Agregar Control
          </button>
        )}
      </div>

      {showForm && (
        <ControlForm
          onSubmit={handleCreate}
          onCancel={() => setShowForm(false)}
        />
      )}

      {editingControl && (
        <ControlForm
          initialData={editingControl}
          onSubmit={handleUpdate}
          onCancel={() => setEditingControl(null)}
          isEdit
        />
      )}

      {!showForm && !editingControl && (!controls || controls.length === 0) ? (
        <EmptyState
          icon={ShieldCheck}
          title="Sin controles definidos"
          description="Agrega controles para gestionar y reducir la probabilidad o impacto de este riesgo."
        />
      ) : (
        <div className="space-y-3">
          {!showForm && !editingControl && controls.map((ctrl, idx) => {
            const matStyle = getMaturityStyle(ctrl.evaluation);
            const statusStyle = getControlStatusStyle(ctrl.status);
            const isNoAplica = ctrl.status === 'No Aplica';

            return (
              <div 
                key={ctrl.id || idx}
                className="sira-card p-4 flex flex-col sm:flex-row gap-4 hover:border-primary-500/30 transition-colors"
              >
                {/* Score badge lateral */}
                <div 
                  className={`w-14 h-14 rounded-xl flex flex-col items-center justify-center flex-shrink-0 border ${matStyle.bg} ${matStyle.border}`}
                  title={`Nivel de madurez: ${matStyle.label}`}
                >
                  <span className={`text-xl font-bold leading-none ${matStyle.text}`}>
                    {isNoAplica ? '—' : ctrl.evaluation}
                  </span>
                  {!isNoAplica && <span className={`text-[9px] font-semibold mt-1 uppercase ${matStyle.text}`}>/5</span>}
                </div>

                {/* Contenido */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 flex-wrap sm:flex-nowrap mb-1">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-100 break-words pr-2">
                        {ctrl.name}
                      </h4>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${statusStyle.bg} ${statusStyle.text} ${statusStyle.border}`}>
                        {ctrl.status}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${matStyle.bg} ${matStyle.text} ${matStyle.border}`}>
                        {matStyle.label}
                      </span>
                    </div>
                  </div>

                  {ctrl.description && (
                    <p className="text-xs text-dark-300 mt-1.5 line-clamp-2">
                      {ctrl.description}
                    </p>
                  )}
                  
                  {ctrl.observations && (
                    <p className="text-[11px] text-dark-400 mt-1.5 italic bg-dark-700/30 p-2 rounded border border-dark-600/30">
                      <span className="font-semibold text-dark-500 mr-1">Obs:</span>
                      {ctrl.observations}
                    </p>
                  )}

                  <div className="flex items-center gap-4 mt-3 text-[10px] text-dark-500">
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      {ctrl.responsible}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {formatDate(ctrl.implementedAt)}
                    </span>
                  </div>
                </div>

                {/* Acciones */}
                <div className="flex sm:flex-col gap-2 items-center justify-center sm:border-l sm:border-dark-700 sm:pl-4">
                  <button
                    onClick={() => setEditingControl(ctrl)}
                    className="btn-icon w-8 h-8 hover:text-primary-400 hover:bg-primary-500/10"
                    title="Editar control"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setDeletingId(ctrl.id)}
                    className="btn-icon w-8 h-8 hover:text-danger-400 hover:bg-danger-500/10"
                    title="Eliminar control"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(deletingId)}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeletingId(null)}
        title="¿Eliminar Control?"
        message="Estás a punto de eliminar este control. No podrás recuperar su historial de evaluación. ¿Deseas continuar?"
        variant="danger"
        confirmLabel="Sí, eliminar control"
      />
    </div>
  );
}

ControlList.propTypes = {
  controls: PropTypes.array,
  onAdd: PropTypes.func.isRequired,
  onUpdate: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default ControlList;

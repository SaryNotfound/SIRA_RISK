// ============================================================
// SIRA — ControlForm
// Formulario para crear/editar controles de un riesgo
// ============================================================

import { useState } from 'react';
import { CONTROL_STATUSES, CONTROL_EVALUATION_SCALE } from '@/data/categories';
import { Tooltip } from '@/components/common/Tooltip';
import { ShieldCheck, X } from 'lucide-react';
import PropTypes from 'prop-types';

const TODAY = new Date().toISOString().split('T')[0];

const EMPTY_FORM = {
  name: '',
  description: '',
  responsible: '',
  implementedAt: TODAY,
  status: 'Planificado',
  evaluation: 0,
  observations: '',
};

const EVALUATION_TOOLTIP = (
  <div className="w-64">
    <p className="font-semibold text-slate-100 mb-2">Escala de Madurez</p>
    <ul className="space-y-1.5 text-xs text-dark-300">
      {CONTROL_EVALUATION_SCALE.map(s => (
        <li key={s.value}>
          <span className="font-semibold text-slate-100">{s.value}:</span> {s.description}
        </li>
      ))}
    </ul>
  </div>
);

export function ControlForm({ initialData, onSubmit, onCancel, isEdit = false }) {
  const [form, setForm] = useState(initialData || EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'El nombre es requerido';
    if (!form.responsible.trim()) errs.responsible = 'El responsable es requerido';
    if (!form.implementedAt) errs.implementedAt = 'La fecha es requerida';
    if (!form.status) errs.status = 'El estado es requerido';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-dark-700/40 rounded-xl p-5 border border-dark-600 space-y-4">
      <div className="flex items-center justify-between mb-2 border-b border-dark-700 pb-3">
        <h4 className="text-base font-semibold text-slate-100 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-primary-400" />
          {isEdit ? 'Editar Control' : 'Nuevo Control'}
        </h4>
        <button type="button" onClick={onCancel} className="btn-icon" aria-label="Cancelar">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Nombre del Control */}
        <div className="md:col-span-2">
          <label className="sira-label" htmlFor="ctrl-name">Nombre del control *</label>
          <input
            id="ctrl-name"
            type="text"
            value={form.name}
            onChange={e => handleChange('name', e.target.value)}
            className={`sira-input ${errors.name ? 'border-danger-500' : ''}`}
            placeholder="Ej: Pruebas de integración semanales"
            aria-required="true"
          />
          {errors.name && <p className="text-xs text-danger-400 mt-1">{errors.name}</p>}
        </div>

        {/* Responsable */}
        <div>
          <label className="sira-label" htmlFor="ctrl-responsible">Responsable *</label>
          <input
            id="ctrl-responsible"
            type="text"
            value={form.responsible}
            onChange={e => handleChange('responsible', e.target.value)}
            className={`sira-input ${errors.responsible ? 'border-danger-500' : ''}`}
            placeholder="Ej: Líder QA"
            aria-required="true"
          />
          {errors.responsible && <p className="text-xs text-danger-400 mt-1">{errors.responsible}</p>}
        </div>

        {/* Fecha de Implementación */}
        <div>
          <label className="sira-label" htmlFor="ctrl-date">Fecha de implementación *</label>
          <input
            id="ctrl-date"
            type="date"
            value={form.implementedAt}
            onChange={e => handleChange('implementedAt', e.target.value)}
            className={`sira-input ${errors.implementedAt ? 'border-danger-500' : ''}`}
            aria-required="true"
          />
          {errors.implementedAt && <p className="text-xs text-danger-400 mt-1">{errors.implementedAt}</p>}
        </div>

        {/* Estado */}
        <div>
          <label className="sira-label" htmlFor="ctrl-status">Estado *</label>
          <select
            id="ctrl-status"
            value={form.status}
            onChange={e => handleChange('status', e.target.value)}
            className={`sira-select ${errors.status ? 'border-danger-500' : ''}`}
            aria-required="true"
          >
            {CONTROL_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          {errors.status && <p className="text-xs text-danger-400 mt-1">{errors.status}</p>}
        </div>

        {/* Evaluación */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-1.5">
            <label className="sira-label !mb-0" htmlFor="ctrl-eval">Evaluación (Madurez)</label>
            <Tooltip content={EVALUATION_TOOLTIP} placement="top" iconOnly />
          </div>
          <div className="flex flex-wrap gap-2">
            {CONTROL_EVALUATION_SCALE.map(scale => (
              <button
                key={scale.value}
                type="button"
                onClick={() => handleChange('evaluation', scale.value)}
                disabled={form.status === 'No Aplica'}
                className={`
                  flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-all duration-200 border
                  flex flex-col items-center justify-center gap-1 min-w-[70px]
                  ${form.status === 'No Aplica' ? 'opacity-40 cursor-not-allowed' : ''}
                  ${form.evaluation === scale.value 
                    ? 'bg-primary-500/20 text-primary-400 border-primary-500/50 shadow-glow-primary scale-105' 
                    : 'bg-dark-800 text-dark-400 border-dark-600 hover:bg-dark-700 hover:text-slate-200'}
                `}
                title={scale.description}
              >
                <span className="text-lg font-bold">{scale.value}</span>
              </button>
            ))}
          </div>
          <p className="text-[10px] text-dark-500 mt-1.5 text-center">
            {CONTROL_EVALUATION_SCALE.find(s => s.value === form.evaluation)?.label.split('—')[1].trim()}
          </p>
        </div>

        {/* Descripción */}
        <div className="md:col-span-2">
          <label className="sira-label" htmlFor="ctrl-desc">Descripción</label>
          <textarea
            id="ctrl-desc"
            value={form.description}
            onChange={e => handleChange('description', e.target.value)}
            placeholder="Detalles sobre en qué consiste el control..."
            rows={2}
            className="sira-textarea"
          />
        </div>

        {/* Observaciones */}
        <div className="md:col-span-2">
          <label className="sira-label" htmlFor="ctrl-obs">Observaciones / Evidencia</label>
          <textarea
            id="ctrl-obs"
            value={form.observations}
            onChange={e => handleChange('observations', e.target.value)}
            placeholder="Hallazgos en la última evaluación, links a evidencia..."
            rows={2}
            className="sira-textarea"
          />
        </div>
      </div>

      {/* Botones */}
      <div className="flex gap-3 justify-end pt-4 mt-2 border-t border-dark-700">
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancelar
        </button>
        <button type="submit" className="btn-primary">
          <ShieldCheck className="w-4 h-4" />
          {isEdit ? 'Guardar Cambios' : 'Registrar Control'}
        </button>
      </div>
    </form>
  );
}

ControlForm.propTypes = {
  initialData: PropTypes.object,
  onSubmit: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  isEdit: PropTypes.bool,
};

export default ControlForm;

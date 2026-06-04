// ============================================================
// SIRA — FollowUpForm
// Formulario para agregar seguimientos a un riesgo
// ============================================================

import { useState } from 'react';
import { STATUSES } from '@/data/categories';
import { PlusCircle, X } from 'lucide-react';
import PropTypes from 'prop-types';

const TODAY = new Date().toISOString().split('T')[0];

const EMPTY = {
  date: TODAY,
  comment: '',
  status: '',
};

/**
 * Formulario de seguimiento inline.
 * @param {Function} onSubmit - Callback con los datos del seguimiento
 * @param {Function} onCancel - Callback cancelar
 * @param {string} currentStatus - Estado actual del riesgo
 */
export function FollowUpForm({ onSubmit, onCancel, currentStatus }) {
  const [form, setForm] = useState({ ...EMPTY, status: currentStatus || 'Activo' });
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.date) errs.date = 'La fecha es requerida';
    if (!form.comment.trim()) errs.comment = 'El comentario es requerido';
    if (!form.status) errs.status = 'El estado es requerido';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    onSubmit({
      date: form.date,
      comment: form.comment.trim(),
      status: form.status,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-dark-700/40 rounded-xl p-4 border border-dark-600 space-y-3">
      <div className="flex items-center justify-between mb-1">
        <h4 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
          <PlusCircle className="w-4 h-4 text-primary-400" />
          Nuevo Seguimiento
        </h4>
        <button type="button" onClick={onCancel} className="btn-icon" aria-label="Cancelar">
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Fecha + Estado */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="sira-label" htmlFor="fu-date">Fecha *</label>
          <input
            id="fu-date"
            type="date"
            value={form.date}
            onChange={e => handleChange('date', e.target.value)}
            className={`sira-input ${errors.date ? 'border-danger-500' : ''}`}
            max={TODAY}
            aria-required="true"
          />
          {errors.date && <p className="text-xs text-danger-400 mt-1">{errors.date}</p>}
        </div>
        <div>
          <label className="sira-label" htmlFor="fu-status">Estado del riesgo *</label>
          <select
            id="fu-status"
            value={form.status}
            onChange={e => handleChange('status', e.target.value)}
            className={`sira-select ${errors.status ? 'border-danger-500' : ''}`}
            aria-required="true"
          >
            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          {errors.status && <p className="text-xs text-danger-400 mt-1">{errors.status}</p>}
        </div>
      </div>

      {/* Comentario */}
      <div>
        <label className="sira-label" htmlFor="fu-comment">Comentario de seguimiento *</label>
        <textarea
          id="fu-comment"
          value={form.comment}
          onChange={e => handleChange('comment', e.target.value)}
          placeholder="Describe el avance, acciones tomadas o novedades del riesgo..."
          rows={3}
          className={`sira-textarea ${errors.comment ? 'border-danger-500' : ''}`}
          aria-required="true"
        />
        {errors.comment && <p className="text-xs text-danger-400 mt-1">{errors.comment}</p>}
      </div>

      {/* Acciones */}
      <div className="flex gap-2 justify-end">
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancelar
        </button>
        <button type="submit" className="btn-primary">
          <PlusCircle className="w-4 h-4" />
          Registrar Seguimiento
        </button>
      </div>
    </form>
  );
}

FollowUpForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  currentStatus: PropTypes.string,
};

export default FollowUpForm;

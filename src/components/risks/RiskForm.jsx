// ============================================================
// SIRA — RiskForm v2
// Formulario completo con tooltips educativos y sugerencias
// ============================================================

import { useState, useEffect, useMemo } from 'react';
import {
  CATEGORIES, PMI_PHASES, STRATEGIES, FREQUENCIES, STATUSES,
  PROBABILITY_SCALE, IMPACT_SCALE,
} from '@/data/categories';
import { calcRiskMetrics, getLevelStyle } from '@/utils/riskCalculations';
import { Badge, LEVEL_VARIANT_MAP } from '@/components/common/Badge';
import { Tooltip } from '@/components/common/Tooltip';
import { Save, RefreshCw, Lightbulb } from 'lucide-react';
import PropTypes from 'prop-types';

// ── Contenido de tooltips ────────────────────────────────────
const PROBABILITY_TOOLTIP = (
  <div>
    <p className="font-semibold text-slate-100 mb-2">Probabilidad de Ocurrencia</p>
    <p className="text-dark-400 mb-2">Posibilidad de que el riesgo ocurra durante la ejecución del proyecto.</p>
    <table className="w-full text-xs border-collapse">
      <thead>
        <tr className="border-b border-dark-600">
          <th className="text-left py-1 text-dark-400 font-semibold">Valor</th>
          <th className="text-left py-1 text-dark-400 font-semibold">Descripción</th>
        </tr>
      </thead>
      <tbody>
        {[
          [1, 'Muy baja — Evento improbable'],
          [2, 'Baja — Poco probable'],
          [3, 'Media — Posibilidad moderada'],
          [4, 'Alta — Probable que ocurra'],
          [5, 'Muy alta — Casi certero'],
        ].map(([v, d]) => (
          <tr key={v} className="border-b border-dark-700/50">
            <td className="py-1 pr-3 font-bold text-primary-400">{v}</td>
            <td className="py-1 text-dark-300">{d}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const IMPACT_TOOLTIP = (
  <div>
    <p className="font-semibold text-slate-100 mb-2">Impacto en el Proyecto</p>
    <p className="text-dark-400 mb-2">Consecuencia sobre el tiempo, costo, alcance, calidad u operación si el riesgo se materializa.</p>
    <table className="w-full text-xs border-collapse">
      <thead>
        <tr className="border-b border-dark-600">
          <th className="text-left py-1 text-dark-400 font-semibold">Valor</th>
          <th className="text-left py-1 text-dark-400 font-semibold">Descripción</th>
        </tr>
      </thead>
      <tbody>
        {[
          [1, 'Insignificante — Sin efecto perceptible'],
          [2, 'Menor — Impacto leve y recuperable'],
          [3, 'Moderado — Afecta objetivos parcialmente'],
          [4, 'Alto — Compromete entregables clave'],
          [5, 'Crítico — Pone en riesgo el proyecto'],
        ].map(([v, d]) => (
          <tr key={v} className="border-b border-dark-700/50">
            <td className="py-1 pr-3 font-bold text-warning-400">{v}</td>
            <td className="py-1 text-dark-300">{d}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const INDICATOR_TOOLTIP = (
  <div>
    <p className="font-semibold text-slate-100 mb-2">Indicador de Seguimiento</p>
    <p className="text-dark-400 mb-2">Representa el porcentaje de cumplimiento o avance de las acciones definidas para controlar el riesgo.</p>
    <ul className="space-y-1 text-xs">
      {[
        ['0%', 'No se ha iniciado ninguna acción'],
        ['25%', 'Acciones apenas iniciadas'],
        ['50%', 'Mitad del plan ejecutado'],
        ['75%', 'Plan casi completado'],
        ['100%', 'Acciones implementadas completamente'],
      ].map(([pct, desc]) => (
        <li key={pct} className="flex items-start gap-2">
          <span className="font-bold text-success-400 w-8 shrink-0">{pct}</span>
          <span className="text-dark-300">{desc}</span>
        </li>
      ))}
    </ul>
  </div>
);

// ── Sugerencias de indicadores por categoría ──────────────────
const INDICATOR_SUGGESTIONS = {
  'Tecnología':         ['% de módulos integrados', '% de pruebas superadas', 'Número de incidencias resueltas', 'Disponibilidad del sistema (%)'],
  'Costos':             ['% de presupuesto ejecutado', 'Variación de costo (CV)', '% de holgura presupuestaria', 'Índice de rendimiento de costo (CPI)'],
  'Cronograma':         ['% de avance del cronograma', 'Variación de plazo (SV)', 'Índice de rendimiento del cronograma (SPI)', '% de hitos completados'],
  'Recursos Humanos':   ['% de capacitación completada', '% de personal certificado', 'Tasa de rotación del equipo', '% de horas de formación realizadas'],
  'Proveedores':        ['% de entregas a tiempo', '% de contratos firmados', 'Número de incumplimientos del proveedor', '% de hitos del proveedor cumplidos'],
  'Operacional':        ['Nivel de reducción del riesgo (%)', 'Número de controles implementados', '% de procedimientos documentados', '% de acciones preventivas ejecutadas'],
  'Legal/Regulatorio':  ['% de requisitos legales cumplidos', 'Número de observaciones regulatorias', '% de documentación legal actualizada'],
  'Calidad':            ['% de defectos corregidos', 'Índice de satisfacción del cliente', '% de pruebas de aceptación superadas'],
};

const DEFAULT_SUGGESTIONS = [
  'Cumplimiento del plan de mitigación (%)',
  'Avance de actividades preventivas (%)',
  'Implementación de controles (%)',
  'Nivel de reducción del riesgo (%)',
  'Acciones completadas vs. planificadas',
];

const EMPTY_FORM = {
  name: '', description: '', category: '', phase: '',
  probability: '', impact: '', strategy: '', actions: '',
  responsible: '', indicator: '', frequency: '', status: 'Activo',
};

/**
 * Formulario crear/editar riesgo con tooltips y sugerencias de indicadores.
 */
export function RiskForm({ initialData, onSubmit, onCancel, isEdit = false }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showIndicatorSuggestions, setShowIndicatorSuggestions] = useState(false);

  useEffect(() => {
    if (isEdit && initialData) {
      setForm({
        name: initialData.name || '',
        description: initialData.description || '',
        category: initialData.category || '',
        phase: initialData.phase || '',
        probability: String(initialData.probability || ''),
        impact: String(initialData.impact || ''),
        strategy: initialData.strategy || '',
        actions: initialData.actions || '',
        responsible: initialData.responsible || '',
        indicator: initialData.indicator || '',
        frequency: initialData.frequency || '',
        status: initialData.status || 'Activo',
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [initialData, isEdit]);

  const metrics = useMemo(() => {
    if (form.probability && form.impact) {
      return calcRiskMetrics(Number(form.probability), Number(form.impact));
    }
    return null;
  }, [form.probability, form.impact]);

  const indicatorSuggestions = useMemo(() => {
    return INDICATOR_SUGGESTIONS[form.category] || DEFAULT_SUGGESTIONS;
  }, [form.category]);

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (submitted && errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const required = ['name', 'category', 'phase', 'probability', 'impact', 'strategy', 'responsible', 'frequency', 'status'];
    const errs = {};
    required.forEach(f => {
      if (!form[f] || String(form[f]).trim() === '') errs[f] = 'Este campo es requerido';
    });
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    onSubmit({
      ...(isEdit && initialData ? { id: initialData.id } : {}),
      name: form.name.trim(), description: form.description.trim(),
      category: form.category, phase: form.phase,
      probability: Number(form.probability), impact: Number(form.impact),
      strategy: form.strategy, actions: form.actions.trim(),
      responsible: form.responsible.trim(), indicator: form.indicator.trim(),
      frequency: form.frequency, status: form.status,
    });
  };

  const levelStyle = metrics ? getLevelStyle(metrics.level) : null;

  return (
    <form onSubmit={handleSubmit} noValidate aria-label={isEdit ? 'Editar riesgo' : 'Crear riesgo'}>
      <div className="space-y-5">

        {/* ── Panel de métricas en tiempo real ── */}
        {metrics && (
          <div className={`rounded-xl p-4 border flex items-center gap-4 ${levelStyle?.bg} ${levelStyle?.border}`}>
            <div className="flex-1">
              <p className="text-xs text-dark-400 mb-1.5">Score calculado automáticamente (P × I)</p>
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-3xl font-bold leading-none" style={{ color: levelStyle?.hex }}>
                  {metrics.score}
                  <span className="text-sm text-dark-500 font-normal ml-1">/25</span>
                </span>
                <Badge text={`Nivel: ${metrics.level}`} variant={LEVEL_VARIANT_MAP[metrics.level] || 'neutral'} dot />
                <Badge text={`Zona: ${metrics.zone}`} variant={LEVEL_VARIANT_MAP[metrics.level] || 'neutral'} />
              </div>
            </div>
            <div className="text-xs text-dark-500 text-right hidden sm:block bg-dark-900/30 rounded-lg p-2">
              <p className="text-dark-400 font-mono text-sm font-semibold">{form.probability} × {form.impact} = {metrics.score}</p>
              <p className="text-dark-600 mt-0.5">Prob. × Impacto</p>
            </div>
          </div>
        )}

        {/* ── Nombre del Riesgo ── */}
        <div>
          <label className="sira-label" htmlFor="risk-name">Nombre del Riesgo *</label>
          <input
            id="risk-name"
            type="text"
            value={form.name}
            onChange={e => handleChange('name', e.target.value)}
            placeholder="Ej: Retraso en integración de módulos del sistema"
            className={`sira-input ${errors.name ? 'border-danger-500 focus:border-danger-400' : ''}`}
            aria-required="true"
          />
          {errors.name && <p className="text-xs text-danger-400 mt-1">{errors.name}</p>}
        </div>

        {/* ── Descripción ── */}
        <div>
          <label className="sira-label" htmlFor="risk-desc">Descripción del Riesgo</label>
          <textarea
            id="risk-desc"
            value={form.description}
            onChange={e => handleChange('description', e.target.value)}
            placeholder="Describe detalladamente el riesgo, sus causas raíz y posibles consecuencias..."
            rows={3}
            className="sira-textarea"
          />
        </div>

        {/* ── Categoría + Fase ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="sira-label" htmlFor="risk-category">Categoría *</label>
            <select
              id="risk-category"
              value={form.category}
              onChange={e => handleChange('category', e.target.value)}
              className={`sira-select ${errors.category ? 'border-danger-500' : ''}`}
              aria-required="true"
            >
              <option value="">Seleccionar categoría</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            {errors.category && <p className="text-xs text-danger-400 mt-1">{errors.category}</p>}
          </div>
          <div>
            <label className="sira-label" htmlFor="risk-phase">Fase PMI *</label>
            <select
              id="risk-phase"
              value={form.phase}
              onChange={e => handleChange('phase', e.target.value)}
              className={`sira-select ${errors.phase ? 'border-danger-500' : ''}`}
              aria-required="true"
            >
              <option value="">Seleccionar fase</option>
              {PMI_PHASES.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            {errors.phase && <p className="text-xs text-danger-400 mt-1">{errors.phase}</p>}
          </div>
        </div>

        {/* ── Probabilidad e Impacto ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <div className="flex items-center mb-1.5">
              <label className="sira-label mb-0" htmlFor="risk-probability">Probabilidad *</label>
              <Tooltip content={PROBABILITY_TOOLTIP} placement="bottom" iconOnly />
            </div>
            <select
              id="risk-probability"
              value={form.probability}
              onChange={e => handleChange('probability', e.target.value)}
              className={`sira-select ${errors.probability ? 'border-danger-500' : ''}`}
              aria-required="true"
            >
              <option value="">Seleccionar (1–5)</option>
              {PROBABILITY_SCALE.map(p => (
                <option key={p.value} value={p.value}>{p.value} — {p.label}</option>
              ))}
            </select>
            {errors.probability && <p className="text-xs text-danger-400 mt-1">{errors.probability}</p>}
          </div>
          <div>
            <div className="flex items-center mb-1.5">
              <label className="sira-label mb-0" htmlFor="risk-impact">Impacto *</label>
              <Tooltip content={IMPACT_TOOLTIP} placement="bottom" iconOnly />
            </div>
            <select
              id="risk-impact"
              value={form.impact}
              onChange={e => handleChange('impact', e.target.value)}
              className={`sira-select ${errors.impact ? 'border-danger-500' : ''}`}
              aria-required="true"
            >
              <option value="">Seleccionar (1–5)</option>
              {IMPACT_SCALE.map(i => (
                <option key={i.value} value={i.value}>{i.value} — {i.label}</option>
              ))}
            </select>
            {errors.impact && <p className="text-xs text-danger-400 mt-1">{errors.impact}</p>}
          </div>
        </div>

        {/* ── Estrategia + Estado ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="sira-label" htmlFor="risk-strategy">Estrategia de Respuesta *</label>
            <select
              id="risk-strategy"
              value={form.strategy}
              onChange={e => handleChange('strategy', e.target.value)}
              className={`sira-select ${errors.strategy ? 'border-danger-500' : ''}`}
              aria-required="true"
            >
              <option value="">Seleccionar estrategia</option>
              {STRATEGIES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            {errors.strategy && <p className="text-xs text-danger-400 mt-1">{errors.strategy}</p>}
          </div>
          <div>
            <label className="sira-label" htmlFor="risk-status">Estado *</label>
            <select
              id="risk-status"
              value={form.status}
              onChange={e => handleChange('status', e.target.value)}
              className="sira-select"
              aria-required="true"
            >
              {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>

        {/* ── Acciones de Control ── */}
        <div>
          <label className="sira-label" htmlFor="risk-actions">Acciones de Control</label>
          <textarea
            id="risk-actions"
            value={form.actions}
            onChange={e => handleChange('actions', e.target.value)}
            placeholder="Describe las acciones preventivas y correctivas planificadas para controlar este riesgo..."
            rows={3}
            className="sira-textarea"
          />
        </div>

        {/* ── Responsable ── */}
        <div>
          <label className="sira-label" htmlFor="risk-responsible">Responsable *</label>
          <input
            id="risk-responsible"
            type="text"
            value={form.responsible}
            onChange={e => handleChange('responsible', e.target.value)}
            placeholder="Ej: Gerente del Proyecto / Director de TI"
            className={`sira-input ${errors.responsible ? 'border-danger-500' : ''}`}
            aria-required="true"
          />
          {errors.responsible && <p className="text-xs text-danger-400 mt-1">{errors.responsible}</p>}
        </div>

        {/* ── Indicador de Seguimiento ── */}
        <div>
          <div className="flex items-center mb-1.5">
            <label className="sira-label mb-0" htmlFor="risk-indicator">Indicador de Seguimiento</label>
            <Tooltip content={INDICATOR_TOOLTIP} placement="top" iconOnly />
          </div>
          <div className="relative">
            <input
              id="risk-indicator"
              type="text"
              value={form.indicator}
              onChange={e => handleChange('indicator', e.target.value)}
              onFocus={() => setShowIndicatorSuggestions(true)}
              onBlur={() => setTimeout(() => setShowIndicatorSuggestions(false), 150)}
              placeholder="Ej: % de módulos integrados exitosamente"
              className="sira-input"
            />
            {/* Sugerencias contextuales */}
            {showIndicatorSuggestions && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-dark-700 border border-dark-600 rounded-xl shadow-xl z-20 overflow-hidden animate-fade-in">
                <div className="flex items-center gap-2 px-3 py-2 border-b border-dark-600">
                  <Lightbulb className="w-3.5 h-3.5 text-warning-400 flex-shrink-0" />
                  <span className="text-xs text-dark-400 font-medium">
                    Sugerencias {form.category ? `para "${form.category}"` : 'de indicadores'}
                  </span>
                </div>
                <ul className="py-1 max-h-48 overflow-y-auto scroll-area">
                  {indicatorSuggestions.map((sug, idx) => (
                    <li key={idx}>
                      <button
                        type="button"
                        onMouseDown={() => {
                          handleChange('indicator', sug);
                          setShowIndicatorSuggestions(false);
                        }}
                        className="w-full text-left px-3 py-2 text-xs text-dark-300 hover:bg-dark-600 hover:text-slate-100 transition-colors duration-100"
                      >
                        {sug}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <p className="text-xs text-dark-600 mt-1.5">
            Describe qué métrica usarás para medir el avance en el control de este riesgo.
          </p>
        </div>

        {/* ── Frecuencia de Revisión ── */}
        <div>
          <label className="sira-label" htmlFor="risk-frequency-group">Frecuencia de Revisión *</label>
          <div id="risk-frequency-group" className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="radiogroup" aria-label="Frecuencia de revisión">
            {FREQUENCIES.map(freq => (
              <label
                key={freq}
                htmlFor={`freq-${freq}`}
                className={`
                  flex items-center justify-center px-3 py-2.5 rounded-xl border cursor-pointer
                  transition-all duration-200 text-sm font-medium select-none
                  ${form.frequency === freq
                    ? 'bg-primary-500/15 border-primary-500/40 text-primary-400 shadow-sm'
                    : 'bg-dark-700/40 border-dark-600 text-dark-400 hover:border-dark-500 hover:text-slate-100 hover:bg-dark-700'
                  }
                `}
              >
                <input
                  type="radio"
                  id={`freq-${freq}`}
                  name="frequency"
                  value={freq}
                  checked={form.frequency === freq}
                  onChange={() => handleChange('frequency', freq)}
                  className="sr-only"
                  aria-label={freq}
                />
                {freq}
              </label>
            ))}
          </div>
          {errors.frequency && <p className="text-xs text-danger-400 mt-1">{errors.frequency}</p>}
        </div>

        {/* ── Botones ── */}
        <div className="flex gap-3 pt-2 border-t border-dark-700/50">
          <button type="button" onClick={onCancel} className="btn-secondary flex-1 justify-center">
            Cancelar
          </button>
          <button type="submit" className="btn-primary flex-1 justify-center">
            {isEdit ? <RefreshCw className="w-4 h-4" /> : <Save className="w-4 h-4" />}
            {isEdit ? 'Guardar Cambios' : 'Crear Riesgo'}
          </button>
        </div>
      </div>
    </form>
  );
}

RiskForm.propTypes = {
  initialData: PropTypes.object,
  onSubmit: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  isEdit: PropTypes.bool,
};

export default RiskForm;

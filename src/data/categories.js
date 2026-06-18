// ============================================================
// SIRA — Constantes y Catálogos del Sistema
// ============================================================

export const CATEGORIES = [
  'Cronograma',
  'Técnico',
  'Datos',
  'Organizacional',
  'Financiero',
  'Proveedores',
  'Operacional',
  'Infraestructura',
  'Talento Humano',
];

export const PMI_PHASES = [
  'Inicio',
  'Planificación',
  'Ejecución',
  'Monitoreo y Control',
  'Cierre',
];

export const STRATEGIES = [
  'Evitar',
  'Mitigar',
  'Transferir',
  'Aceptar',
];

export const FREQUENCIES = [
  'Semanal',
  'Quincenal',
  'Mensual',
  'Trimestral',
];

export const STATUSES = [
  'Activo',
  'En Seguimiento',
  'Mitigado',
  'Cerrado',
];

export const PROBABILITY_SCALE = [
  { value: 1, label: '1 — Muy Baja', description: 'Rara vez ocurre (<10%)' },
  { value: 2, label: '2 — Baja', description: 'Poco probable (10-30%)' },
  { value: 3, label: '3 — Media', description: 'Puede ocurrir (30-50%)' },
  { value: 4, label: '4 — Alta', description: 'Probable que ocurra (50-70%)' },
  { value: 5, label: '5 — Muy Alta', description: 'Casi seguro que ocurre (>70%)' },
];

export const IMPACT_SCALE = [
  { value: 1, label: '1 — Muy Bajo', description: 'Impacto insignificante' },
  { value: 2, label: '2 — Bajo', description: 'Impacto menor manejable' },
  { value: 3, label: '3 — Medio', description: 'Impacto moderado con gestión' },
  { value: 4, label: '4 — Alto', description: 'Impacto significativo en el proyecto' },
  { value: 5, label: '5 — Muy Alto', description: 'Impacto crítico / catastrófico' },
];

export const RISK_LEVELS = {
  LOW: 'Bajo',
  MODERATE: 'Moderado',
  HIGH: 'Alto',
  CRITICAL: 'Crítico',
};

export const RISK_ZONES = {
  LOW: 'Baja',
  MODERATE: 'Moderada',
  HIGH: 'Alta',
  CRITICAL: 'Crítica',
};

export const LEVEL_COLORS = {
  Bajo: { bg: 'bg-success-500/20', text: 'text-success-400', border: 'border-success-500/30', hex: '#10B981' },
  Moderado: { bg: 'bg-warning-500/20', text: 'text-warning-400', border: 'border-warning-500/30', hex: '#F59E0B' },
  Alto: { bg: 'bg-orange-500/20', text: 'text-orange-400', border: 'border-orange-500/30', hex: '#F97316' },
  Crítico: { bg: 'bg-danger-500/20', text: 'text-danger-400', border: 'border-danger-500/30', hex: '#EF4444' },
};

export const STATUS_COLORS = {
  'Activo': { bg: 'bg-primary-500/20', text: 'text-primary-400', border: 'border-primary-500/30' },
  'En Seguimiento': { bg: 'bg-warning-500/20', text: 'text-warning-400', border: 'border-warning-500/30' },
  'Mitigado': { bg: 'bg-success-500/20', text: 'text-success-400', border: 'border-success-500/30' },
  'Cerrado': { bg: 'bg-dark-600/40', text: 'text-dark-400', border: 'border-dark-600/30' },
};

export const STRATEGY_COLORS = {
  'Evitar': { bg: 'bg-danger-500/20', text: 'text-danger-400', hex: '#EF4444' },
  'Mitigar': { bg: 'bg-warning-500/20', text: 'text-warning-400', hex: '#F59E0B' },
  'Transferir': { bg: 'bg-secondary-500/20', text: 'text-secondary-400', hex: '#6366F1' },
  'Aceptar': { bg: 'bg-success-500/20', text: 'text-success-400', hex: '#10B981' },
};

export const FREQUENCY_DAYS = {
  'Semanal': 7,
  'Quincenal': 14,
  'Mensual': 30,
  'Trimestral': 90,
};

export const STORAGE_KEYS = {
  RISKS: 'sira_risks',
  APP_VERSION: 'sira_version',
};

export const APP_VERSION = '1.0.0';

// ============================================================
// CONTROLES DE RIESGO
// ============================================================

export const CONTROL_STATUSES = [
  'Planificado',
  'En Implementación',
  'Implementado',
  'No Aplica',
];

export const CONTROL_EVALUATION_SCALE = [
  { value: 0, label: '0 — Sin Control', description: 'El control no se ha implementado' },
  { value: 1, label: '1 — Crítico', description: 'Control crítico / muy inefectivo' },
  { value: 2, label: '2 — Deficiente', description: 'Control deficiente, se aplica de forma inconsistente' },
  { value: 3, label: '3 — Aceptable', description: 'Control aceptable, reduce parcialmente el riesgo' },
  { value: 4, label: '4 — Bueno', description: 'Control efectivo, funciona correctamente' },
  { value: 5, label: '5 — Excelente', description: 'Control excelente, óptimo nivel de protección' },
];

export const CONTROL_MATURITY_COLORS = {
  0: { hex: '#64748B', bg: 'bg-dark-500/20', text: 'text-dark-400', border: 'border-dark-500/30' },
  1: { hex: '#EF4444', bg: 'bg-danger-500/20', text: 'text-danger-400', border: 'border-danger-500/30' },
  2: { hex: '#F97316', bg: 'bg-orange-500/20', text: 'text-orange-400', border: 'border-orange-500/30' },
  3: { hex: '#F59E0B', bg: 'bg-warning-500/20', text: 'text-warning-400', border: 'border-warning-500/30' },
  4: { hex: '#10B981', bg: 'bg-success-500/20', text: 'text-success-400', border: 'border-success-500/30' },
  5: { hex: '#3B82F6', bg: 'bg-primary-500/20', text: 'text-primary-400', border: 'border-primary-500/30' },
};

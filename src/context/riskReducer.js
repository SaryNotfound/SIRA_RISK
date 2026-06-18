// ============================================================
// SIRA — Risk Reducer
// Gestiona el estado global de riesgos con useReducer
// ============================================================

import { calcRiskMetrics, generateRiskId } from '@/utils/riskCalculations';
import { generateFollowUpId } from '@/utils/formatters';
import { setItem } from '@/services/storageService';
import { STORAGE_KEYS } from '@/data/categories';

// ── Tipos de Acción ───────────────────────────────────────
export const ACTIONS = {
  LOAD_STORAGE: 'LOAD_STORAGE',
  ADD_RISK: 'ADD_RISK',
  UPDATE_RISK: 'UPDATE_RISK',
  DELETE_RISK: 'DELETE_RISK',
  ADD_FOLLOWUP: 'ADD_FOLLOWUP',
  ADD_CONTROL: 'ADD_CONTROL',
  UPDATE_CONTROL: 'UPDATE_CONTROL',
  DELETE_CONTROL: 'DELETE_CONTROL',
};

// ── Estado Inicial ────────────────────────────────────────
export const initialState = {
  risks: [],
  isLoaded: false,
};

/**
 * Persiste el array de riesgos en localStorage.
 * @param {Array} risks
 */
function persistRisks(risks) {
  setItem(STORAGE_KEYS.RISKS, risks);
}

// ── Reducer Principal ─────────────────────────────────────
export function riskReducer(state, action) {
  switch (action.type) {

    // ── Carga inicial desde localStorage o datos iniciales
    case ACTIONS.LOAD_STORAGE: {
      return {
        ...state,
        risks: action.payload,
        isLoaded: true,
      };
    }

    // ── Agregar nuevo riesgo
    case ACTIONS.ADD_RISK: {
      const { probability, impact, ...rest } = action.payload;
      const metrics = calcRiskMetrics(probability, impact);
      const newRisk = {
        id: generateRiskId(state.risks),
        probability: Number(probability),
        impact: Number(impact),
        ...metrics,
        ...rest,
        followUps: [],
        createdAt: new Date().toISOString(),
      };
      const updated = [...state.risks, newRisk];
      persistRisks(updated);
      return { ...state, risks: updated };
    }

    // ── Actualizar riesgo existente
    case ACTIONS.UPDATE_RISK: {
      const { id, probability, impact, ...rest } = action.payload;
      const metrics = calcRiskMetrics(probability, impact);
      const updated = state.risks.map(risk => {
        if (risk.id !== id) return risk;
        return {
          ...risk,
          probability: Number(probability),
          impact: Number(impact),
          ...metrics,
          ...rest,
          updatedAt: new Date().toISOString(),
        };
      });
      persistRisks(updated);
      return { ...state, risks: updated };
    }

    // ── Eliminar riesgo por ID
    case ACTIONS.DELETE_RISK: {
      const updated = state.risks.filter(r => r.id !== action.payload);
      persistRisks(updated);
      return { ...state, risks: updated };
    }

    // ── Agregar seguimiento a un riesgo
    case ACTIONS.ADD_FOLLOWUP: {
      const { riskId, followUp } = action.payload;
      const updated = state.risks.map(risk => {
        if (risk.id !== riskId) return risk;
        const newFollowUp = {
          ...followUp,
          id: generateFollowUpId(riskId, risk.followUps),
          createdAt: new Date().toISOString(),
        };
        return {
          ...risk,
          followUps: [...(risk.followUps || []), newFollowUp],
          updatedAt: new Date().toISOString(),
        };
      });
      persistRisks(updated);
      return { ...state, risks: updated };
    }

    // ── Agregar control a un riesgo
    case ACTIONS.ADD_CONTROL: {
      const { riskId, control } = action.payload;
      const updated = state.risks.map(risk => {
        if (risk.id !== riskId) return risk;
        const newControl = {
          ...control,
          createdAt: new Date().toISOString(),
        };
        return {
          ...risk,
          controls: [...(risk.controls || []), newControl],
          updatedAt: new Date().toISOString(),
        };
      });
      persistRisks(updated);
      return { ...state, risks: updated };
    }

    // ── Actualizar control existente
    case ACTIONS.UPDATE_CONTROL: {
      const { riskId, control } = action.payload;
      const updated = state.risks.map(risk => {
        if (risk.id !== riskId) return risk;
        const updatedControls = (risk.controls || []).map(c => 
          c.id === control.id ? { ...control, updatedAt: new Date().toISOString() } : c
        );
        return {
          ...risk,
          controls: updatedControls,
          updatedAt: new Date().toISOString(),
        };
      });
      persistRisks(updated);
      return { ...state, risks: updated };
    }

    // ── Eliminar control
    case ACTIONS.DELETE_CONTROL: {
      const { riskId, controlId } = action.payload;
      const updated = state.risks.map(risk => {
        if (risk.id !== riskId) return risk;
        return {
          ...risk,
          controls: (risk.controls || []).filter(c => c.id !== controlId),
          updatedAt: new Date().toISOString(),
        };
      });
      persistRisks(updated);
      return { ...state, risks: updated };
    }

    default:
      return state;
  }
}

// ============================================================
// SIRA — RiskContext
// Context API + useReducer para estado global de riesgos
// ============================================================

import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { riskReducer, initialState, ACTIONS } from './riskReducer';
import { getItem, setItem } from '@/services/storageService';
import { initialRisks } from '@/data/initialRisks';
import { STORAGE_KEYS } from '@/data/categories';

// ── Contexto ──────────────────────────────────────────────
const RiskContext = createContext(null);

// ── Provider ──────────────────────────────────────────────
/**
 * Proveedor del contexto de riesgos.
 * Carga datos desde localStorage al iniciar, o usa datos iniciales.
 */
export function RiskProvider({ children }) {
  const [state, dispatch] = useReducer(riskReducer, initialState);

  // Carga inicial: localStorage → datos iniciales
  useEffect(() => {
    const stored = getItem(STORAGE_KEYS.RISKS, null);
    if (stored && Array.isArray(stored) && stored.length > 0) {
      // Migración automática: si los riesgos en localStorage no tienen controles,
      // les asociamos los controles iniciales predefinidos para facilitar la visualización.
      let migrated = false;
      const updatedRisks = stored.map(storedRisk => {
        if (!storedRisk.controls || storedRisk.controls.length === 0) {
          const defaultRisk = initialRisks.find(r => r.id === storedRisk.id);
          if (defaultRisk && defaultRisk.controls && defaultRisk.controls.length > 0) {
            migrated = true;
            return {
              ...storedRisk,
              controls: defaultRisk.controls
            };
          }
        }
        // Asegurar que al menos existe el array controls
        if (!storedRisk.controls) {
          migrated = true;
          return {
            ...storedRisk,
            controls: []
          };
        }
        return storedRisk;
      });

      if (migrated) {
        setItem(STORAGE_KEYS.RISKS, updatedRisks);
      }

      dispatch({ type: ACTIONS.LOAD_STORAGE, payload: updatedRisks });
    } else {
      dispatch({ type: ACTIONS.LOAD_STORAGE, payload: initialRisks });
    }
  }, []);

  // ── Acciones Helper ───────────────────────────────────────

  /** Agrega un nuevo riesgo al sistema */
  const addRisk = useCallback((riskData) => {
    dispatch({ type: ACTIONS.ADD_RISK, payload: riskData });
  }, []);

  /** Actualiza un riesgo existente */
  const updateRisk = useCallback((riskData) => {
    dispatch({ type: ACTIONS.UPDATE_RISK, payload: riskData });
  }, []);

  /** Elimina un riesgo por su ID */
  const deleteRisk = useCallback((riskId) => {
    dispatch({ type: ACTIONS.DELETE_RISK, payload: riskId });
  }, []);

  /** Agrega un seguimiento a un riesgo */
  const addFollowUp = useCallback((riskId, followUpData) => {
    dispatch({
      type: ACTIONS.ADD_FOLLOWUP,
      payload: { riskId, followUp: followUpData },
    });
  }, []);

  /** Agrega un nuevo control a un riesgo */
  const addControl = useCallback((riskId, controlData) => {
    dispatch({
      type: ACTIONS.ADD_CONTROL,
      payload: { riskId, control: controlData },
    });
  }, []);

  /** Actualiza un control existente de un riesgo */
  const updateControl = useCallback((riskId, controlData) => {
    dispatch({
      type: ACTIONS.UPDATE_CONTROL,
      payload: { riskId, control: controlData },
    });
  }, []);

  /** Elimina un control de un riesgo */
  const deleteControl = useCallback((riskId, controlId) => {
    dispatch({
      type: ACTIONS.DELETE_CONTROL,
      payload: { riskId, controlId },
    });
  }, []);

  const value = {
    risks: state.risks,
    isLoaded: state.isLoaded,
    dispatch,
    addRisk,
    updateRisk,
    deleteRisk,
    addFollowUp,
    addControl,
    updateControl,
    deleteControl,
  };

  return (
    <RiskContext.Provider value={value}>
      {children}
    </RiskContext.Provider>
  );
}

// ── Hook de consumo ───────────────────────────────────────
/**
 * Hook para consumir el RiskContext.
 * Lanza error si se usa fuera del RiskProvider.
 */
export function useRisk() {
  const context = useContext(RiskContext);
  if (!context) {
    throw new Error('useRisk debe usarse dentro de un RiskProvider');
  }
  return context;
}

export default RiskContext;

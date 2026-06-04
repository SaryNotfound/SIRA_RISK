// ============================================================
// SIRA — useLocalStorage
// Hook genérico de persistencia bidireccional
// ============================================================

import { useState, useEffect, useCallback } from 'react';

/**
 * Hook genérico para sincronizar estado con localStorage.
 * @param {string} key - Clave de localStorage
 * @param {*} initialValue - Valor inicial si no existe en storage
 * @returns {[*, Function]} [storedValue, setValue]
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`[useLocalStorage] Error al leer "${key}":`, error);
      return initialValue;
    }
  });

  const setValue = useCallback((value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.warn(`[useLocalStorage] Error al guardar "${key}":`, error);
    }
  }, [key, storedValue]);

  // Sincronizar si la clave cambia externamente (ej: otra pestaña)
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === key && e.newValue !== null) {
        try {
          setStoredValue(JSON.parse(e.newValue));
        } catch {
          // ignorar errores de parse
        }
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [key]);

  return [storedValue, setValue];
}

export default useLocalStorage;

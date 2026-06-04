// ============================================================
// SIRA — Servicio de LocalStorage
// Abstracción segura con manejo de errores
// ============================================================

/**
 * Obtiene y parsea un valor de localStorage.
 * @param {string} key
 * @param {*} fallback - Valor por defecto si no existe
 * @returns {*}
 */
export function getItem(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (error) {
    console.warn(`[SIRA Storage] Error al leer "${key}":`, error);
    return fallback;
  }
}

/**
 * Serializa y guarda un valor en localStorage.
 * @param {string} key
 * @param {*} value
 * @returns {boolean} true si fue exitoso
 */
export function setItem(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn(`[SIRA Storage] Error al guardar "${key}":`, error);
    return false;
  }
}

/**
 * Elimina una clave de localStorage.
 * @param {string} key
 */
export function removeItem(key) {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.warn(`[SIRA Storage] Error al eliminar "${key}":`, error);
  }
}

/**
 * Limpia todo el localStorage de SIRA (solo claves con prefijo 'sira_').
 */
export function clearSiraStorage() {
  try {
    const keys = Object.keys(localStorage).filter(k => k.startsWith('sira_'));
    keys.forEach(k => localStorage.removeItem(k));
  } catch (error) {
    console.warn('[SIRA Storage] Error al limpiar storage:', error);
  }
}

/**
 * Verifica si localStorage está disponible en el navegador.
 * @returns {boolean}
 */
export function isStorageAvailable() {
  try {
    const test = '__sira_test__';
    localStorage.setItem(test, '1');
    localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
}

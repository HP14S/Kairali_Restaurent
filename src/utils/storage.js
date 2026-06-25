// Safe LocalStorage wrapper with memory fallback for sandboxed iframe environments
const memoryStore = {};

export const safeStorage = {
  getItem: (key) => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        return localStorage.getItem(key);
      }
    } catch (e) {
      console.warn(`localStorage.getItem blocked/unavailable for key "${key}". using memory fallback.`, e);
    }
    return memoryStore[key] || null;
  },
  setItem: (key, value) => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem(key, value);
        return;
      }
    } catch (e) {
      console.warn(`localStorage.setItem blocked/unavailable for key "${key}". using memory fallback.`, e);
    }
    memoryStore[key] = value;
  },
  removeItem: (key) => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.removeItem(key);
        return;
      }
    } catch (e) {
      console.warn(`localStorage.removeItem blocked/unavailable for key "${key}". using memory fallback.`, e);
    }
    delete memoryStore[key];
  }
};

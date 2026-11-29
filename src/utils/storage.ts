/**
 * Saves serializable data to localStorage under the given key.
 */
export function saveToStorage<T>(key: string, data: T): void {
  try {
    const serialized = JSON.stringify(data);
    window.localStorage.setItem(key, serialized);
  } catch (error) {
    console.error(`Gagal menyimpan data ke localStorage (${key}):`, error);
  }
}

/**
 * Loads and parses data from localStorage, returning fallback if missing or invalid.
 */
export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) {
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch (error) {
    console.error(`Gagal membaca data dari localStorage (${key}):`, error);
    return fallback;
  }
}

import { MMKV } from 'react-native-mmkv';

export const storage = new MMKV({ id: 'sinify.app' });

export function getString(key: string): string | null {
  return storage.getString(key) ?? null;
}

export function setString(key: string, value: string): void {
  storage.set(key, value);
}

export function removeKey(key: string): void {
  storage.delete(key);
}

export function getJSON<T>(key: string, fallback: T): T {
  const raw = storage.getString(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function setJSON<T>(key: string, value: T): void {
  storage.set(key, JSON.stringify(value));
}

export function clearAll(): void {
  storage.clearAll();
}

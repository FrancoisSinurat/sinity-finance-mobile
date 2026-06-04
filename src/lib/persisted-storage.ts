/**
 * Synchronous persisted storage backed by MMKV.
 * Drop-in replacement for the old AsyncStorage-based hydration model.
 */
import { getString, removeKey, setString } from '@/lib/storage/mmkv';

export function hydratePersistedStorage(): Promise<void> {
  return Promise.resolve();
}

export function getPersistedItem(key: string): string | null {
  return getString(key);
}

export function setPersistedItem(key: string, value: string): void {
  setString(key, value);
}

export function removePersistedItem(key: string): void {
  removeKey(key);
}

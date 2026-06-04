import { getPersistedItem, setPersistedItem } from '@/lib/persisted-storage';

export type SavingsTarget = {
  id: string;
  name: string;
  targetAmount: number;
  savedAmount: number;
  timelineType?: 'date' | 'term';
  deadline?: string;
  termValue?: number;
  termUnit?: 'week' | 'month' | 'year';
  note?: string;
  createdAt: string;
};

export type WishlistPriority = 'low' | 'medium' | 'high';
export type WishlistStatus = 'planning' | 'saving' | 'ready' | 'bought';

export type WishlistItem = {
  id: string;
  name: string;
  price: number;
  priority: WishlistPriority;
  status: WishlistStatus;
  note?: string;
  targetId?: string;
  createdAt: string;
};

const TARGETS_KEY = 'sinity_savings_targets_v1';
const WISHLIST_KEY = 'sinity_wishlist_items_v1';

function safeRead<T>(key: string, guard: (value: unknown) => value is T[]): T[] {
  const raw = getPersistedItem(key);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    return guard(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function safeWrite<T>(key: string, value: T[]): void {
  setPersistedItem(key, JSON.stringify(value));
}

function isSavingsTargetArray(value: unknown): value is SavingsTarget[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        item &&
        typeof item === 'object' &&
        typeof (item as SavingsTarget).id === 'string' &&
        typeof (item as SavingsTarget).name === 'string',
    )
  );
}

function isWishlistArray(value: unknown): value is WishlistItem[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        item &&
        typeof item === 'object' &&
        typeof (item as WishlistItem).id === 'string' &&
        typeof (item as WishlistItem).name === 'string',
    )
  );
}

export function getSavingsTargets(): SavingsTarget[] {
  return safeRead<SavingsTarget>(TARGETS_KEY, isSavingsTargetArray).sort((a, b) =>
    a.name.localeCompare(b.name),
  );
}

export function saveSavingsTargets(items: SavingsTarget[]): void {
  safeWrite(TARGETS_KEY, items);
}

export function getWishlistItems(): WishlistItem[] {
  return safeRead<WishlistItem>(WISHLIST_KEY, isWishlistArray).sort((a, b) =>
    a.name.localeCompare(b.name),
  );
}

export function saveWishlistItems(items: WishlistItem[]): void {
  safeWrite(WISHLIST_KEY, items);
}

export function computeTargetProgress(target: SavingsTarget, savedAmountOverride?: number): number {
  if (target.targetAmount <= 0) return 0;
  const savedAmount = savedAmountOverride ?? target.savedAmount;
  return Math.min((savedAmount / target.targetAmount) * 100, 100);
}

export function createLocalId(prefix: string): string {
  const rand = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  return `${prefix}-${rand}`;
}

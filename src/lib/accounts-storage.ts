import type { Account as ApiAccount, AccountType as ApiAccountType } from '@/lib/api/types';
import { accountsService } from '@/lib/api/services/accounts.service';
import { getJakartaTimestamp } from '@/lib/date-time';
import { getPersistedItem, setPersistedItem } from '@/lib/persisted-storage';
import { createLocalId } from '@/lib/goals-storage';

export type AccountType = ApiAccountType;

export type Account = {
  id: string;
  name: string;
  accountNumber: string;
  type: AccountType;
  initialBalance: number;
  balance: number;
  income: number;
  expense: number;
  color: 'pink' | 'sky' | 'indigo' | 'green';
  createdAt: string;
};

export type TransferRecord = {
  id: string;
  fromAccountId: string;
  toAccountId: string;
  amount: number;
  date: string;
  note?: string;
  expenseInvoiceId?: number;
  incomeInvoiceId?: number;
  createdAt: string;
};

const ACCOUNTS_KEY = 'accounts_v1';
const TRANSFERS_KEY = 'account_transfers_v1';

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function fromApi(a: ApiAccount): Account {
  return {
    id: String(a.id),
    name: a.name,
    accountNumber: a.account_number || '',
    type: a.type as AccountType,
    initialBalance: a.initial_balance,
    balance: a.balance || a.initial_balance,
    income: a.income || 0,
    expense: a.expense || 0,
    color: a.color as Account['color'],
    createdAt: a.created_at || getJakartaTimestamp(),
  };
}

export function getAccounts(): Account[] {
  const parsed = safeParse<Partial<Account>[]>(getPersistedItem(ACCOUNTS_KEY), []);
  if (!Array.isArray(parsed)) return [];
  return parsed
    .filter((item) => item && typeof item.id === 'string' && typeof item.name === 'string')
    .map((item) => ({
      id: item.id as string,
      name: item.name as string,
      accountNumber:
        typeof item.accountNumber === 'string' && item.accountNumber.trim()
          ? item.accountNumber.trim()
          : String(item.id).replace(/-/g, '').slice(-10),
      type: (item.type as AccountType) ?? 'other',
      initialBalance: Number(item.initialBalance ?? 0),
      balance: Number(item.balance ?? item.initialBalance ?? 0),
      income: Number(item.income ?? 0),
      expense: Number(item.expense ?? 0),
      color: (item.color as Account['color']) ?? 'pink',
      createdAt: typeof item.createdAt === 'string' ? item.createdAt : getJakartaTimestamp(),
    }));
}

export function saveAccounts(accounts: Account[]): void {
  setPersistedItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

export function deleteAccount(id: string): void {
  const accounts = getAccounts().filter((a) => a.id !== id);
  saveAccounts(accounts);
}

export function getTransfers(): TransferRecord[] {
  return safeParse<TransferRecord[]>(getPersistedItem(TRANSFERS_KEY), []);
}

export function createTransfer(
  input: Omit<TransferRecord, 'id' | 'createdAt'>,
): TransferRecord {
  const next: TransferRecord = {
    id: createLocalId('xfer'),
    createdAt: getJakartaTimestamp(),
    ...input,
  };
  const transfers = getTransfers();
  setPersistedItem(TRANSFERS_KEY, JSON.stringify([next, ...transfers]));
  return next;
}

export async function getAccountsAsync(): Promise<Account[]> {
  try {
    const apiAccounts = await accountsService.getAll();
    if (!Array.isArray(apiAccounts)) return getAccounts();
    const mapped = apiAccounts.map(fromApi);
    saveAccounts(mapped);
    return mapped;
  } catch {
    return getAccounts();
  }
}

export async function createAccountAsync(
  input: Omit<Account, 'id' | 'createdAt' | 'balance' | 'income' | 'expense'>,
): Promise<Account> {
  const apiAccount = await accountsService.create({
    name: input.name,
    account_number: input.accountNumber,
    type: input.type,
    initial_balance: input.initialBalance,
    color: input.color,
  });
  const next = fromApi(apiAccount);
  saveAccounts([next, ...getAccounts()]);
  return next;
}

export async function updateAccountAsync(
  id: string,
  patch: Partial<Omit<Account, 'id' | 'createdAt' | 'balance' | 'income' | 'expense'>>,
): Promise<Account | null> {
  const apiId = parseInt(id, 10);
  if (Number.isNaN(apiId)) return null;
  const apiAccount = await accountsService.update(apiId, {
    name: patch.name,
    account_number: patch.accountNumber,
    type: patch.type,
    initial_balance: patch.initialBalance,
    color: patch.color,
  });
  const next = fromApi(apiAccount);
  const accounts = getAccounts();
  const idx = accounts.findIndex((a) => a.id === id);
  if (idx >= 0) {
    accounts[idx] = next;
    saveAccounts(accounts);
  }
  return next;
}

export async function deleteAccountAsync(id: string): Promise<void> {
  const apiId = parseInt(id, 10);
  if (!Number.isNaN(apiId)) {
    try {
      await accountsService.delete(apiId);
    } catch {
      // continue with local delete
    }
  }
  deleteAccount(id);
}

import { clearSecureToken, getSecureToken, setSecureToken } from '@/lib/storage/keychain';

type JwtPayload = Record<string, unknown>;

let logoutHandler: (() => void) | null = null;

export function setLogoutHandler(handler: () => void): void {
  logoutHandler = handler;
}

export async function isAuthenticated(): Promise<boolean> {
  const token = await getToken();
  return !!token;
}

export async function getToken(): Promise<string | null> {
  return getSecureToken();
}

export async function setToken(token: string): Promise<void> {
  await setSecureToken(token);
}

export async function logout(): Promise<void> {
  await clearSecureToken();
  logoutHandler?.();
}

export function getTokenPayloadSync(token: string | null): JwtPayload | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length < 2) return null;
  try {
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
    const binary =
      typeof globalThis.atob === 'function'
        ? globalThis.atob(padded)
        : decodeBase64(padded);
    return JSON.parse(binary) as JwtPayload;
  } catch {
    return null;
  }
}

function decodeBase64(input: string): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
  let str = input.replace(/[^A-Za-z0-9+/=]/g, '');
  let output = '';
  for (let i = 0; i < str.length; ) {
    const e1 = chars.indexOf(str.charAt(i++));
    const e2 = chars.indexOf(str.charAt(i++));
    const e3 = chars.indexOf(str.charAt(i++));
    const e4 = chars.indexOf(str.charAt(i++));
    const c1 = (e1 << 2) | (e2 >> 4);
    const c2 = ((e2 & 15) << 4) | (e3 >> 2);
    const c3 = ((e3 & 3) << 6) | e4;
    output += String.fromCharCode(c1);
    if (e3 !== 64) output += String.fromCharCode(c2);
    if (e4 !== 64) output += String.fromCharCode(c3);
  }
  return output;
}

export async function getTokenPayload(): Promise<JwtPayload | null> {
  const token = await getToken();
  return getTokenPayloadSync(token);
}

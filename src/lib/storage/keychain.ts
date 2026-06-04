import * as Keychain from 'react-native-keychain';

const SERVICE = 'sinify.auth';

export async function setSecureToken(token: string): Promise<void> {
  await Keychain.setGenericPassword('token', token, { service: SERVICE });
}

export async function getSecureToken(): Promise<string | null> {
  try {
    const creds = await Keychain.getGenericPassword({ service: SERVICE });
    if (!creds) return null;
    return creds.password || null;
  } catch {
    return null;
  }
}

export async function clearSecureToken(): Promise<void> {
  try {
    await Keychain.resetGenericPassword({ service: SERVICE });
  } catch {
    // ignore
  }
}

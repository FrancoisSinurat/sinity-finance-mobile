import Config from 'react-native-config';

const DEFAULT_API_BASE_URL = 'http://192.168.68.103:8080';

const normalizePath = (value: string): string => {
  const withLeadingSlash = value.startsWith('/') ? value : `/${value}`;
  return withLeadingSlash.replace(/\/+$/, '');
};

const normalizeBaseUrl = (value: string): string => value.replace(/\/+$/, '');

const joinUrl = (base: string, path: string): string =>
  `${normalizeBaseUrl(base)}${normalizePath(path)}`;

const getBaseUrl = (): string =>
  normalizeBaseUrl(Config.API_BASE_URL || DEFAULT_API_BASE_URL);

const getAuthBaseUrl = (): string =>
  normalizeBaseUrl(
    Config.AUTH_API_BASE_URL || Config.API_BASE_URL || DEFAULT_API_BASE_URL,
  );

const getBooleanEnv = (value: string | undefined, defaultValue: boolean): boolean => {
  if (value == null) return defaultValue;
  const normalized = value.trim().toLowerCase();
  if (['1', 'true', 'yes', 'on'].includes(normalized)) return true;
  if (['0', 'false', 'no', 'off'].includes(normalized)) return false;
  return defaultValue;
};

export const apiConfig = {
  baseUrl: getBaseUrl(),
  auth: {
    mockOnBackendError: getBooleanEnv(Config.AUTH_MOCK_ON_BACKEND_ERROR, true),
    loginUrl: joinUrl(
      getAuthBaseUrl(),
      Config.AUTH_LOGIN_PATH || '/api/v1/auth/login',
    ),
    registerUrl: joinUrl(
      getAuthBaseUrl(),
      Config.AUTH_REGISTER_PATH || '/api/v1/auth/register',
    ),
  },
  chatUrl: Config.CHAT_API_URL || '',
  timeout: 15_000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'ngrok-skip-browser-warning': 'true',
  },
} as const;

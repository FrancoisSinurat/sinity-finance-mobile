/**
 * Push notifications skeleton — wired up fully in Phase 16.
 *
 * Phase 16 will add:
 *   - @react-native-firebase/messaging for FCM token + foreground/background
 *   - @notifee/react-native for display + budget alert scheduling
 *   - POST device token to backend (`/api/devices/register`)
 *   - deep-link handler from notification tap into Budget screen
 *
 * For now this exports stubs so the rest of the app compiles.
 */

export async function registerForPushNotifications(): Promise<string | null> {
  return null;
}

export async function scheduleBudgetAlert(_title: string, _body: string): Promise<void> {
  return;
}

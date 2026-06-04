import { createDrawerNavigator } from '@react-navigation/drawer';
import { useTheme } from '@/contexts/ThemeContext';
import { getScreenColors } from '@/lib/theme/palette';
import { DrawerContent } from '@/components/navigation/DrawerContent';
import { DashboardScreen } from '@/screens/DashboardScreen';
import { PemasukkanScreen } from '@/screens/PemasukkanScreen';
import { PengeluaranScreen } from '@/screens/PengeluaranScreen';
import { BudgetScreen } from '@/screens/BudgetScreen';
import { GoalsScreen } from '@/screens/GoalsScreen';
import { AccountsScreen } from '@/screens/AccountsScreen';
import { ReportsScreen } from '@/screens/ReportsScreen';
import { CateringScreen } from '@/screens/CateringScreen';
import { SettingsScreen } from '@/screens/SettingsScreen';
import { ProfileScreen } from '@/screens/ProfileScreen';
import { AssistantScreen } from '@/screens/AssistantScreen';
import type { AppDrawerParamList } from './types';

const Drawer = createDrawerNavigator<AppDrawerParamList>();

export function AppDrawer() {
  const { theme, colorTheme } = useTheme();
  const colors = getScreenColors(theme, colorTheme);

  return (
    <Drawer.Navigator
      drawerContent={(props) => <DrawerContent {...props} />}
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.text,
        headerTitleStyle: { fontWeight: '700' },
        drawerStyle: { backgroundColor: colors.card, width: 290 },
        drawerActiveTintColor: colors.palette.primary,
        drawerInactiveTintColor: colors.muted,
        drawerLabelStyle: { fontWeight: '600', marginLeft: -8 },
      }}>
      <Drawer.Screen name="Dashboard" component={DashboardScreen} options={{ title: 'Dashboard' }} />
      <Drawer.Screen name="Pemasukkan" component={PemasukkanScreen} options={{ title: 'Pemasukkan' }} />
      <Drawer.Screen name="Pengeluaran" component={PengeluaranScreen} options={{ title: 'Pengeluaran' }} />
      <Drawer.Screen name="Budget" component={BudgetScreen} options={{ title: 'Budget' }} />
      <Drawer.Screen name="Goals" component={GoalsScreen} options={{ title: 'Target' }} />
      <Drawer.Screen name="Accounts" component={AccountsScreen} options={{ title: 'Rekening' }} />
      <Drawer.Screen name="Reports" component={ReportsScreen} options={{ title: 'Laporan' }} />
      <Drawer.Screen name="Catering" component={CateringScreen} options={{ title: 'Catering' }} />
      <Drawer.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings' }} />
      <Drawer.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Profil', drawerItemStyle: { display: 'none' } }}
      />
      <Drawer.Screen name="Assistant" component={AssistantScreen} options={{ title: 'AI Assistant' }} />
    </Drawer.Navigator>
  );
}

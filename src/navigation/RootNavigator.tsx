import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { getScreenColors } from '@/lib/theme/palette';
import { AuthStack } from './AuthStack';
import { AppDrawer } from './AppDrawer';
import { SinifyLoadingScreen } from '@/components/branding/SinifyLoadingScreen';

export function RootNavigator() {
  const { ready, authenticated } = useAuth();
  const { theme, colorTheme } = useTheme();
  const colors = getScreenColors(theme, colorTheme);

  const navTheme = theme === 'dark'
    ? {
        ...DarkTheme,
        colors: {
          ...DarkTheme.colors,
          background: colors.background,
          card: colors.card,
          text: colors.text,
          border: colors.border,
          primary: colors.palette.primary,
        },
      }
    : {
        ...DefaultTheme,
        colors: {
          ...DefaultTheme.colors,
          background: colors.background,
          card: colors.card,
          text: colors.text,
          border: colors.border,
          primary: colors.palette.primary,
        },
      };

  if (!ready) return <SinifyLoadingScreen />;

  return (
    <NavigationContainer theme={navTheme}>
      {authenticated ? <AppDrawer /> : <AuthStack />}
    </NavigationContainer>
  );
}

import { StatusBar } from 'react-native';
import { AppProviders } from './providers';
import { RootNavigator } from '@/navigation/RootNavigator';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import { useTheme } from '@/contexts/ThemeContext';

export function App() {
  return (
    <ErrorBoundary>
      <AppProviders>
        <StatusBarBridge />
        <RootNavigator />
      </AppProviders>
    </ErrorBoundary>
  );
}

function StatusBarBridge() {
  const { theme } = useTheme();
  return (
    <StatusBar
      barStyle={theme === 'dark' ? 'light-content' : 'dark-content'}
      backgroundColor="transparent"
      translucent
    />
  );
}

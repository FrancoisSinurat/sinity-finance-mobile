import { Component, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

type Props = { children: ReactNode };
type State = { error: Error | null };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: { componentStack?: string }) {
    if (__DEV__) {
      console.error('[ErrorBoundary]', error, info.componentStack);
    }
    // TODO Phase 18.6: hook up Crashlytics / Sentry here
  }

  reset = () => this.setState({ error: null });

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <ScrollView
        contentContainerStyle={styles.root}
        style={styles.scroll}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Aplikasi mengalami kesalahan</Text>
        <Text style={styles.message}>{this.state.error.message}</Text>
        {__DEV__ && this.state.error.stack ? (
          <Text style={styles.stack}>{this.state.error.stack}</Text>
        ) : null}
        <Pressable onPress={this.reset} style={styles.button}>
          <Text style={styles.buttonLabel}>Coba lagi</Text>
        </Pressable>
      </ScrollView>
    );
  }
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: '#020617' },
  root: { padding: 24, gap: 12, justifyContent: 'center', flexGrow: 1 },
  title: { color: '#fff', fontSize: 22, fontWeight: '800' },
  message: { color: '#fca5a5', fontSize: 15, lineHeight: 22 },
  stack: { color: '#94a3b8', fontFamily: 'monospace', fontSize: 11, marginTop: 12 },
  button: {
    marginTop: 16,
    backgroundColor: '#22c55e',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
  },
  buttonLabel: { color: '#fff', fontWeight: '700', fontSize: 16 },
});

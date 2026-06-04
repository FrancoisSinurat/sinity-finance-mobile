import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { sendAssistantMessages, type AssistantMessage } from '@/lib/assistant-client';
import { useTheme } from '@/contexts/ThemeContext';
import { getPalette, getScreenColors, hexAlpha } from '@/lib/theme/palette';
import { Screen } from '@/components/ui/Screen';
import { Input } from '@/components/ui/Input';
import { haptics } from '@/lib/haptics';

export function AssistantScreen() {
  const { theme, colorTheme } = useTheme();
  const colors = getScreenColors(theme, colorTheme);
  const palette = getPalette(colorTheme);
  const [messages, setMessages] = useState<AssistantMessage[]>([
    { role: 'assistant', content: 'Halo! Ada yang bisa aku bantu soal keuanganmu?' },
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);

  const send = async () => {
    const text = input.trim();
    if (!text || sending) return;
    haptics.light();
    const next: AssistantMessage[] = [...messages, { role: 'user', content: text }];
    setMessages(next);
    setInput('');
    setSending(true);
    try {
      const reply = await sendAssistantMessages(next);
      setMessages([...next, { role: 'assistant', content: reply }]);
    } catch (e) {
      setMessages([
        ...next,
        {
          role: 'assistant',
          content: e instanceof Error ? e.message : 'Assistant belum dapat dihubungi.',
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <Screen title="AI Assistant" subtitle="Tanya apa saja seputar keuanganmu" scroll={false}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
        keyboardVerticalOffset={80}>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingVertical: 12, gap: 10 }}
          showsVerticalScrollIndicator={false}>
          {messages.map((m, idx) => (
            <View
              key={idx}
              style={[
                styles.bubble,
                m.role === 'user'
                  ? { backgroundColor: palette.primary, alignSelf: 'flex-end' }
                  : {
                      backgroundColor: hexAlpha(palette.primary, theme === 'dark' ? 0.18 : 0.1),
                      alignSelf: 'flex-start',
                    },
              ]}>
              <Text
                style={{
                  color: m.role === 'user' ? '#fff' : colors.text,
                  fontSize: 14,
                  lineHeight: 20,
                }}>
                {m.content}
              </Text>
            </View>
          ))}
        </ScrollView>

        <View style={[styles.inputBar, { borderTopColor: colors.border }]}>
          <View style={{ flex: 1 }}>
            <Input
              value={input}
              onChangeText={setInput}
              placeholder="Tulis pesan..."
              editable={!sending}
              returnKeyType="send"
              onSubmitEditing={() => void send()}
            />
          </View>
          <Pressable
            disabled={sending}
            onPress={() => void send()}
            style={[styles.sendBtn, { backgroundColor: palette.primary, opacity: sending ? 0.5 : 1 }]}>
            <Icon name="send" size={18} color="#fff" />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  bubble: {
    maxWidth: '82%',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 18,
  },
  inputBar: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    alignItems: 'flex-end',
  },
  sendBtn: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

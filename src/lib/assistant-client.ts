import { apiConfig } from "@/lib/api/config";

export type AssistantMessage = { role: "user" | "assistant"; content: string };

export async function sendAssistantMessages(
  messages: AssistantMessage[]
): Promise<string> {
  if (!apiConfig.chatUrl) {
    throw new Error("Assistant belum dikonfigurasi (EXPO_PUBLIC_CHAT_API_URL).");
  }

  const res = await fetch(apiConfig.chatUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ messages }),
  });

  const text = await res.text();
  let data: { message?: string; error?: string } = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    // ignore
  }

  if (!res.ok) {
    throw new Error(data.error || data.message || "Gagal menghubungi assistant");
  }

  if (!data.message) {
    throw new Error("Response assistant tidak valid");
  }

  return data.message;
}

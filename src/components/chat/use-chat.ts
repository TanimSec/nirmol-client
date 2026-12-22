import { useState } from "react";
import { api, ApiError } from "@/lib/api";

export interface ChatMessage {
  role: "user" | "assistant";
  text: string;
}

/** The API accepts the last ten messages. */
const HISTORY = 10;

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [state, setState] = useState<"idle" | "waiting">("idle");
  const [error, setError] = useState<string>();

  async function ask(conversation: ChatMessage[]) {
    setMessages(conversation);
    setError(undefined);
    setState("waiting");
    try {
      const { data } = await api<{ reply: string }>("/ai/chat", {
        method: "POST",
        body: { messages: conversation.slice(-HISTORY) },
        isPublic: true,
      });
      setMessages([...conversation, { role: "assistant", text: data.reply }]);
    } catch (problem) {
      setError(problem instanceof ApiError ? problem.message : "The assistant could not answer. Please try again.");
    } finally {
      setState("idle");
    }
  }

  /** After an unanswered question, the new one replaces it. */
  const answered = messages.at(-1)?.role === "user" ? messages.slice(0, -1) : messages;

  return {
    messages,
    state,
    error,
    send: (text: string) => ask([...answered, { role: "user", text }]),
    retry: () => ask(messages),
  };
}

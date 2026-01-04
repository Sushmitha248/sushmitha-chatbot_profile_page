import { Chat, Message } from "@/context/chat/chat.types";

const BASE_URL = "https://api.nirvoenx.com";

export const chatApi = {
  async getChats(): Promise<Chat[]> {
    return request<Chat[]>(`${BASE_URL}/chats`);
  },

  async getMessages(chatId: string): Promise<Message[]> {
    return request<Message[]>(`${BASE_URL}/chats/${chatId}`);
  },

  async sendMessage(chatId: string, content: string): Promise<Message> {
    return request<Message>(`${BASE_URL}/message`, {
      method: "POST",
      body: { chatId, content },
    });
  },
};

// REQUEST HANDLER
async function request<T>(
  url: string,
  options?: {
    method?: "GET" | "POST" | "PUT" | "DELETE";
    body?: any;
    token?: string;
  }
): Promise<T> {
  const res = await fetch(url, {
    method: options?.method ?? "GET",
    headers: {
      "Content-Type": "application/json",
      // Authorization: `Bearer ${options?.token}`,
    },
    body: options?.body ? JSON.stringify(options.body) : undefined,
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(error || "API Error");
  }

  if (res.status === 204) return undefined as T;

  return (await res.json()) as T;
}

import { Chat, Message } from "@/context/chat/chat.types";
import { seedChats, seedMessages } from "@/context/chat/chat.seed";

export const chatMockApi = {
  async getChats(): Promise<Chat[]> {
    await delay();
    return seedChats;
  },

  async createChat(
    title: string,
    type: "general" | "health" | "emergency"
  ): Promise<Chat> {
    await delay();
    return {
      id: Date.now().toString(),
      title,
      createdAt: Date.now(),
      pinned: false,
      archived: false,
    };
  },

  async getMessages(chatId: string): Promise<Message[]> {
    await delay();
    return seedMessages[chatId] || [];
  },

  async sendMessage(
    chatId: string,
    content: string
  ): Promise<{ userMessage: Message; aiMessage: Message }> {
    await delay();

    const userMessage: Message = {
      id: Date.now().toString(),
      chatId,
      role: "user",
      content,
      createdAt: Date.now(),
    };

    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      chatId,
      role: "assistant",
      content: "Dummy AI response. Replace with backend later.",
      createdAt: Date.now() + 1,
    };

    return { userMessage, aiMessage };
  },

  async deleteChat(chatId: string): Promise<void> {
    await delay();
  },

  async updateChat(chatId: string, updates: Partial<Chat>): Promise<Chat> {
    await delay();
    return {
      id: chatId,
      title: updates.title || "",
      createdAt: updates.createdAt || Date.now(),
      pinned: updates.pinned,
      archived: updates.archived,
    };
  },
};

function delay(ms = 700) {
  return new Promise((res) => setTimeout(res, ms));
}

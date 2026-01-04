import { Chat, Message } from "@/context/chat/chat.types";
import { seedChats, seedMessages } from "@/context/chat/chat.seed";

export const chatMockApi = {
  async getChats(): Promise<Chat[]> {
    await delay();
    return seedChats;
  },

  async getMessages(chatId: string): Promise<Message[]> {
    await delay();
    return seedMessages[chatId] || [];
  },

  async sendMessage(
    chatId: string,
    content: string
  ): Promise<Message> {
    await delay();

    return {
      id: Date.now().toString(),
      chatId,
      role: "assistant",
      content:
        "Dummy AI response. Replace with backend later.",
      createdAt: Date.now(),
    };
  },
};

function delay(ms = 700) {
  return new Promise(res => setTimeout(res, ms));
}

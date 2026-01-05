import { Chat, Message } from "@/context/chat/chat.types";
import { mvpBackendClient } from "@/services/client";
import { API_ROUTES } from "@/constants/api";

export const chatApi = {
  async getChats(): Promise<Chat[]> {
    try {
      const response = await mvpBackendClient.get<any>('/chats', { includeAuth: false });
      return response.data || [];
    } catch (error) {
      console.error('Error fetching chats:', error);
      return [];
    }
  },

  async getMessages(chatId: string): Promise<Message[]> {
    try {
      const response = await mvpBackendClient.get<any>(`/chats/${chatId}`, { includeAuth: false });
      return response.data || [];
    } catch (error) {
      console.error('Error fetching messages:', error);
      return [];
    }
  },

  async sendMessage(chatId: string, content: string): Promise<Message> {
    try {
      const response = await mvpBackendClient.post<any>(
        '/messages',
        { chatId, content },
        { includeAuth: false }
      );
      return response.data || {
        id: Date.now().toString(),
        content,
        timestamp: new Date().toISOString(),
        sender: 'user',
      };
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : 'Failed to send message');
    }
  },
};

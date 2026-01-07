import { Chat, Message } from "@/context/chat/chat.types";
import { mvpBackendClient } from "@/services/client";
import { API_ROUTES } from "@/constants/api";

export type { Chat, Message };

export const chatApi = {
  async getChats(): Promise<Chat[]> {
    try {
      const response = await mvpBackendClient.get<any>("/chats", {
        includeAuth: false,
      });
      return response.data || [];
    } catch (error) {
      console.error("Error fetching chats:", error);
      return [];
    }
  },

  async createChat(
    title: string,
    type: "general" | "health" | "emergency"
  ): Promise<Chat> {
    try {
      const response = await mvpBackendClient.post<any>(
        "/chats",
        { title, type },
        { includeAuth: false }
      );
      return (
        response.data || {
          id: Date.now().toString(),
          title,
          type,
          messages: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
      );
    } catch (error) {
      throw new Error(
        error instanceof Error ? error.message : "Failed to create chat"
      );
    }
  },

  async getMessages(chatId: string): Promise<Message[]> {
    try {
      const response = await mvpBackendClient.get<any>(`/chats/${chatId}`, {
        includeAuth: false,
      });
      return response.data || [];
    } catch (error) {
      console.error("Error fetching messages:", error);
      return [];
    }
  },

  async sendMessage(
    chatId: string,
    content: string
  ): Promise<{ userMessage: Message; aiMessage: Message }> {
    try {
      const response = await mvpBackendClient.post<any>(
        "/messages",
        { chatId, content },
        { includeAuth: false }
      );

      // API should return both messages
      if (response.data?.userMessage && response.data?.aiMessage) {
        return {
          userMessage: response.data.userMessage,
          aiMessage: response.data.aiMessage,
        };
      }

      // Fallback for old API format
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
        content: response.data?.content || "Response received",
        createdAt: Date.now() + 1,
      };

      return { userMessage, aiMessage };
    } catch (error) {
      throw new Error(
        error instanceof Error ? error.message : "Failed to send message"
      );
    }
  },

  async deleteChat(chatId: string): Promise<void> {
    try {
      await mvpBackendClient.delete(`/chats/${chatId}`, { includeAuth: false });
    } catch (error) {
      throw new Error(
        error instanceof Error ? error.message : "Failed to delete chat"
      );
    }
  },

  async updateChat(chatId: string, updates: Partial<Chat>): Promise<Chat> {
    try {
      const response = await mvpBackendClient.put<any>(
        `/chats/${chatId}`,
        updates,
        { includeAuth: false }
      );
      return response.data || response;
    } catch (error) {
      throw new Error(
        error instanceof Error ? error.message : "Failed to update chat"
      );
    }
  },
};

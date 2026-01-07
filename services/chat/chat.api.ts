import { backendClient } from "@/services/client";
import { getAuthToken } from "@/services/auth/auth.api";

// Types
export interface Chat {
  id: string;
  title: string;
  type: "default" | "curaforge" | "wellip" | "platform";
  pinned: boolean;
  archived: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  chatId: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
}

// Chat API
export const chatApi = {
  // Get all chats for current user
  async getChats(): Promise<Chat[]> {
    try {
      const response = await backendClient.get<{ chats: any[] }>("/api/chats");
      return (response.chats || []).map((chat) => ({
        id: chat._id || chat.id,
        title: chat.title,
        type: chat.type || "default",
        pinned: chat.pinned || false,
        archived: chat.archived || false,
        createdAt: chat.createdAt,
        updatedAt: chat.updatedAt,
      }));
    } catch (error) {
      console.error("Get chats error:", error);
      return [];
    }
  },

  // Create new chat
  async createChat(title?: string, type?: string): Promise<Chat | null> {
    try {
      const response = await backendClient.post<{ chat: any }>("/api/chats", {
        title,
        type,
      });
      const chat = response.chat;
      return {
        id: chat._id || chat.id,
        title: chat.title,
        type: chat.type || "default",
        pinned: chat.pinned || false,
        archived: chat.archived || false,
        createdAt: chat.createdAt,
        updatedAt: chat.updatedAt,
      };
    } catch (error) {
      console.error("Create chat error:", error);
      return null;
    }
  },

  // Update chat (rename, pin, archive)
  async updateChat(
    chatId: string,
    data: { title?: string; pinned?: boolean; archived?: boolean }
  ): Promise<Chat | null> {
    try {
      const response = await backendClient.put<{ chat: any }>(
        `/api/chats/${chatId}`,
        data
      );
      const chat = response.chat;
      return {
        id: chat._id || chat.id,
        title: chat.title,
        type: chat.type || "default",
        pinned: chat.pinned || false,
        archived: chat.archived || false,
        createdAt: chat.createdAt,
        updatedAt: chat.updatedAt,
      };
    } catch (error) {
      console.error("Update chat error:", error);
      return null;
    }
  },

  // Delete chat
  async deleteChat(chatId: string): Promise<boolean> {
    try {
      await backendClient.delete(`/api/chats/${chatId}`);
      return true;
    } catch (error) {
      console.error("Delete chat error:", error);
      return false;
    }
  },

  // Get messages for a chat
  async getMessages(chatId: string): Promise<Message[]> {
    try {
      const response = await backendClient.get<{ messages: any[] }>(
        `/api/messages/${chatId}`
      );
      return (response.messages || []).map((msg) => ({
        id: msg._id || msg.id,
        chatId: msg.chatId,
        role: msg.role,
        content: msg.content,
        createdAt: msg.createdAt,
      }));
    } catch (error) {
      console.error("Get messages error:", error);
      return [];
    }
  },

  // Send message and get AI response
  async sendMessage(
    chatId: string,
    content: string
  ): Promise<{ userMessage: Message; aiMessage: Message } | null> {
    try {
      const response = await backendClient.post<{
        userMessage: any;
        aiMessage: any;
      }>(`/api/messages/${chatId}`, { content });

      return {
        userMessage: {
          id: response.userMessage.id,
          chatId,
          role: "user",
          content: response.userMessage.content,
          createdAt: response.userMessage.createdAt,
        },
        aiMessage: {
          id: response.aiMessage.id,
          chatId,
          role: "assistant",
          content: response.aiMessage.content,
          createdAt: response.aiMessage.createdAt,
        },
      };
    } catch (error) {
      console.error("Send message error:", error);
      return null;
    }
  },
};

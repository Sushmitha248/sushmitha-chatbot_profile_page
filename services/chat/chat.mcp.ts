import { Chat, Message } from "@/context/chat/chat.types";
import { mcpClient } from "../mcpClient";

export type { Chat, Message };

export const chatMCPService = {
  async getChats(): Promise<Chat[]> {
    // Local chats stored in memory/localStorage
    return [];
  },

  async createChat(
    title: string,
    type: "general" | "health" | "emergency"
  ): Promise<Chat> {
    // Create chat locally - no backend needed
    return {
      id: Date.now().toString(),
      title,
      createdAt: Date.now(),
      pinned: false,
      archived: false,
    };
  },

  async getMessages(chatId: string): Promise<Message[]> {
    // Messages are stored in ChatContext
    return [];
  },

  async sendMessage(
    chatId: string,
    content: string
  ): Promise<{ userMessage: Message; aiMessage: Message }> {
    // Create user message
    const userMessage: Message = {
      id: Date.now().toString(),
      chatId,
      role: "user",
      content,
      createdAt: Date.now(),
    };

    try {
      // Send to MCP server - use sendMessage for chat-based AI
      const response = await mcpClient.sendMessage(content, chatId);

      // Return both user and AI messages
      return {
        userMessage,
        aiMessage: {
          id: (Date.now() + 1).toString(),
          chatId,
          role: "assistant",
          content: response,
          createdAt: Date.now() + 1,
        },
      };
    } catch (error) {
      console.error("MCP Error:", error);
      return {
        userMessage,
        aiMessage: {
          id: (Date.now() + 1).toString(),
          chatId,
          role: "assistant",
          content:
            "I apologize, but I'm having trouble connecting to the AI service. Please try again.",
          createdAt: Date.now() + 1,
        },
      };
    }
  },

  async deleteChat(chatId: string): Promise<void> {
    // Delete from local storage
  },

  async updateChat(chatId: string, updates: Partial<Chat>): Promise<Chat> {
    // Update in local storage
    return {
      id: chatId,
      title: updates.title || "",
      createdAt: updates.createdAt || Date.now(),
      pinned: updates.pinned,
      archived: updates.archived,
    };
  },
};

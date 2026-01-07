import { Chat, Message } from "@/context/chat/chat.types";
import { mcpClient } from "@/services/mcpClient";

export const chatMCPService = {
  async getChats(): Promise<Chat[]> {
    // Return empty for now - chats are managed in context
    return [];
  },

  async createChat(
    title: string,
    type: "general" | "health" | "emergency"
  ): Promise<Chat> {
    // Create chat locally - no backend needed in MCP mode
    return {
      id: Date.now().toString(),
      title,
      createdAt: Date.now(),
      pinned: false,
      archived: false,
    };
  },

  async getMessages(chatId: string): Promise<Message[]> {
    // Return empty for now - messages are managed in context
    return [];
  },

  async sendMessage(
    chatId: string,
    content: string
  ): Promise<{ userMessage: Message; aiMessage: Message }> {
    const userMessage: Message = {
      id: Date.now().toString(),
      chatId,
      role: "user",
      content,
      createdAt: Date.now(),
    };

    try {
      // Send message to MCP server and get AI response
      const aiResponse = await mcpClient.sendMessage(content, chatId);

      return {
        userMessage,
        aiMessage: {
          id: (Date.now() + 1).toString(),
          chatId,
          role: "assistant",
          content: aiResponse,
          createdAt: Date.now() + 1,
        },
      };
    } catch (error) {
      console.error("Error sending message to MCP:", error);

      // Return error message
      return {
        userMessage,
        aiMessage: {
          id: (Date.now() + 1).toString(),
          chatId,
          role: "assistant",
          content:
            "Sorry, I'm having trouble connecting to the healthcare services. Please try again.",
          createdAt: Date.now() + 1,
        },
      };
    }
  },

  async deleteChat(chatId: string): Promise<void> {
    // No-op for MCP mode
  },

  async updateChat(chatId: string, updates: Partial<Chat>): Promise<Chat> {
    // Return updated chat
    return {
      id: chatId,
      title: updates.title || "",
      createdAt: updates.createdAt || Date.now(),
      pinned: updates.pinned,
      archived: updates.archived,
    };
  },
};

import { Chat, Message } from "@/context/chat/chat.types";
import { mcpClient } from "@/services/mcpClient";

export const chatMCPService = {
  async getChats(): Promise<Chat[]> {
    // Return empty for now - chats are managed in context
    return [];
  },

  async getMessages(chatId: string): Promise<Message[]> {
    // Return empty for now - messages are managed in context
    return [];
  },

  async sendMessage(chatId: string, content: string): Promise<Message> {
    try {
      // Send message to MCP server and get AI response
      const aiResponse = await mcpClient.sendMessage(content);

      return {
        id: Date.now().toString(),
        chatId,
        role: "assistant",
        content: aiResponse,
        createdAt: Date.now(),
      };
    } catch (error) {
      console.error("Error sending message to MCP:", error);

      // Return error message
      return {
        id: Date.now().toString(),
        chatId,
        role: "assistant",
        content:
          "Sorry, I'm having trouble connecting to the healthcare services. Please ensure the MCP server is running on port 4000.",
        createdAt: Date.now(),
      };
    }
  },
};

import { chatApi } from "./chat.api";
import { chatMockApi } from "./chat.mock";
import { chatMCPService } from "./chat.mcp";

// Export types
export type { Chat, Message } from "@/context/chat/chat.types";

// false = dummy, true = real backend, 'mcp' = MCP chatbot
const USE_API = "mcp"; // Real AI chatbot enabled!

export const chatService =
  USE_API === "mcp" ? chatMCPService : USE_API ? chatApi : chatMockApi;

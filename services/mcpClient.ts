import { API_BASE_URLS } from "@/constants/api";

export interface MCPToolCall {
  name: string;
  arguments: Record<string, any>;
}

export interface MCPResponse {
  message?: string;
  result?: string;
  [key: string]: any;
}

class MCPClient {
  private baseUrl: string;
  private sessionId: string;

  constructor() {
    this.baseUrl = API_BASE_URLS.MVP_SERVER;
    this.sessionId = `session_${Date.now()}_${Math.random()
      .toString(36)
      .substr(2, 9)}`;
  }

  // Reset session (for new chat)
  resetSession() {
    this.sessionId = `session_${Date.now()}_${Math.random()
      .toString(36)
      .substr(2, 9)}`;
  }

  async callTool(toolName: string, args: Record<string, any>): Promise<string> {
    try {
      console.log(`MCP: Calling tool ${toolName} with args:`, args);

      const response = await fetch(`${this.baseUrl}/tool/${toolName}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(args),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = (await response.json()) as MCPResponse;
      console.log("MCP: Tool response:", data);

      return data.message || data.result || JSON.stringify(data);
    } catch (error) {
      console.error("MCP: Tool call error", error);
      throw error;
    }
  }

  async sendMessage(message: string, chatId?: string): Promise<string> {
    try {
      const sessionId = chatId || this.sessionId;
      console.log(`MCP: Sending to chat [${sessionId}]:`, message);

      const response = await fetch(`${this.baseUrl}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message, sessionId }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = (await response.json()) as MCPResponse;
      console.log("MCP: Chat response:", data);

      return data.message || "I'm here to help with healthcare services!";
    } catch (error) {
      console.error("MCP: Chat error", error);
      return `Hi! I'm NirveonX 👋

I can help you with:
🚑 **Ambulance** - Say "I need an ambulance"
💊 **Medicines** - Say "Order medicines"
👨‍⚕️ **Doctor** - Say "Book a doctor"

What do you need?`;
    }
  }
}

export const mcpClient = new MCPClient();

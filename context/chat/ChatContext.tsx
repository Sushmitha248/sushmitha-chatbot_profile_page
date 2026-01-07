import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
} from "react";
import { chatService, Chat, Message } from "@/services/chat/chat.service";
import { useAuth } from "@/context/auth/AuthContext";

// Extended types
type ExtendedChat = Chat & {
  pinned: boolean;
  archived: boolean;
};

type ChatContextType = {
  chats: ExtendedChat[];
  messages: Record<string, Message[]>;
  activeChatId: string | null;
  loading: boolean;
  
  // Actions
  createChat: (firstMessage?: string) => Promise<string>;
  setActiveChat: (chatId: string | null) => void;
  sendMessage: (chatId: string, content: string) => Promise<void>;
  deleteChat: (chatId: string) => Promise<void>;
  renameChat: (chatId: string, title: string) => Promise<void>;
  togglePinChat: (chatId: string) => Promise<void>;
  archiveChat: (chatId: string) => Promise<void>;
  resetChatState: () => void;
  refreshChats: () => Promise<void>;
  
  // Preset chats
  openCuraForgeX: () => Promise<string>;
  openWellip: () => Promise<string>;
  openPlatform: () => Promise<string>;
};

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export function ChatProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated, token } = useAuth();
  
  const [chats, setChats] = useState<ExtendedChat[]>([]);
  const [messages, setMessages] = useState<Record<string, Message[]>>({});
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Load chats when authenticated
  useEffect(() => {
    if (isAuthenticated && token) {
      refreshChats();
    } else {
      // Clear state when logged out
      setChats([]);
      setMessages({});
      setActiveChatId(null);
    }
  }, [isAuthenticated, token]);

  // Refresh chats from API
  const refreshChats = useCallback(async () => {
    if (!isAuthenticated) return;
    
    setLoading(true);
    try {
      const apiChats = await chatService.getChats();
      setChats(apiChats.map(chat => ({
        ...chat,
        pinned: chat.pinned || false,
        archived: chat.archived || false,
      })));
    } catch (error) {
      console.error("Failed to load chats:", error);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  // Load messages for active chat
  useEffect(() => {
    if (activeChatId && !messages[activeChatId]) {
      loadMessages(activeChatId);
    }
  }, [activeChatId]);

  const loadMessages = async (chatId: string) => {
    try {
      const apiMessages = await chatService.getMessages(chatId);
      setMessages(prev => ({
        ...prev,
        [chatId]: apiMessages,
      }));
    } catch (error) {
      console.error("Failed to load messages:", error);
    }
  };

  // Create new chat
  const createChat = async (firstMessage?: string): Promise<string> => {
    const newChat = await chatService.createChat(
      firstMessage?.slice(0, 50) || "New chat", "general"
    );
    
    if (!newChat) {
      // Fallback to local chat if API fails
      const localId = Date.now().toString();
      setChats(prev => [{
        id: localId,
        title: firstMessage?.slice(0, 50) || "New chat",
        type: "default",
        pinned: false,
        archived: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }, ...prev]);
      setMessages(prev => ({ ...prev, [localId]: [] }));
      setActiveChatId(localId);
      return localId;
    }
    
    setChats(prev => [{
      ...newChat,
      pinned: newChat.pinned || false,
      archived: newChat.archived || false,
    }, ...prev]);
    setMessages(prev => ({ ...prev, [newChat.id]: [] }));
    setActiveChatId(newChat.id);
    
    // Send first message if provided
    if (firstMessage && newChat.id) {
      await sendMessage(newChat.id, firstMessage);
    }
    
    return newChat.id;
  };

  // Preset chat helpers
  const createPresetChat = async (type: string, title: string): Promise<string> => {
    const existing = chats.find(c => c.type === type && !c.archived);
    if (existing) {
      setActiveChatId(existing.id);
      return existing.id;
    }
    
    const newChat = await chatService.createChat(title, type as 'general' | 'health' | 'emergency');
    if (newChat) {
      setChats(prev => [{
        ...newChat,
        pinned: newChat.pinned || false,
        archived: newChat.archived || false,
      }, ...prev]);
      setMessages(prev => ({ ...prev, [newChat.id]: [] }));
      setActiveChatId(newChat.id);
      return newChat.id;
    }
    
    return createChat(title);
  };

  const openCuraForgeX = () => createPresetChat("curaforge", "CuraForgeX");
  const openWellip = () => createPresetChat("wellip", "Wellip");
  const openPlatform = () => createPresetChat("platform", "Platform");

  // Send message
  const sendMessage = async (chatId: string, content: string) => {
    // Optimistically add user message
    const tempUserMsg: Message = {
      id: `temp-${Date.now()}`,
      chatId,
      role: "user",
      content,
      createdAt: new Date().toISOString(),
    };
    
    setMessages(prev => ({
      ...prev,
      [chatId]: [...(prev[chatId] || []), tempUserMsg],
    }));
    
    // Update chat title if "New chat"
    const chat = chats.find(c => c.id === chatId);
    if (chat && chat.title === "New chat") {
      setChats(prev => prev.map(c =>
        c.id === chatId ? { ...c, title: content.slice(0, 50) } : c
      ));
    }
    
    // Send to API
    const result = await chatService.sendMessage(chatId, content);
    
    if (result) {
      // Replace temp message with real ones
      setMessages(prev => ({
        ...prev,
        [chatId]: [
          ...(prev[chatId] || []).filter(m => m.id !== tempUserMsg.id),
          result.userMessage,
          result.aiMessage,
        ],
      }));
    } else {
      // Add fallback AI message on error
      const fallbackAiMsg: Message = {
        id: `temp-ai-${Date.now()}`,
        chatId,
        role: "assistant",
        content: "I'm having trouble connecting. Please try again.",
        createdAt: new Date().toISOString(),
      };
      setMessages(prev => ({
        ...prev,
        [chatId]: [...(prev[chatId] || []), fallbackAiMsg],
      }));
    }
  };

  // Delete chat
  const deleteChat = async (chatId: string) => {
    await chatService.deleteChat(chatId);
    setChats(prev => prev.filter(c => c.id !== chatId));
    setMessages(prev => {
      const copy = { ...prev };
      delete copy[chatId];
      return copy;
    });
    if (activeChatId === chatId) {
      setActiveChatId(null);
    }
  };

  // Rename chat
  const renameChat = async (chatId: string, title: string) => {
    await chatService.updateChat(chatId, { title });
    setChats(prev => prev.map(c =>
      c.id === chatId ? { ...c, title } : c
    ));
  };

  // Toggle pin
  const togglePinChat = async (chatId: string) => {
    const chat = chats.find(c => c.id === chatId);
    if (!chat) return;
    
    await chatService.updateChat(chatId, { pinned: !chat.pinned });
    setChats(prev => prev.map(c =>
      c.id === chatId ? { ...c, pinned: !c.pinned } : c
    ));
  };

  // Archive chat
  const archiveChat = async (chatId: string) => {
    await chatService.updateChat(chatId, { archived: true });
    setChats(prev => prev.filter(c => c.id !== chatId));
    if (activeChatId === chatId) {
      setActiveChatId(null);
    }
  };

  // Reset state (on logout)
  const resetChatState = () => {
    setChats([]);
    setMessages({});
    setActiveChatId(null);
  };

  // Sort chats (pinned first)
  const sortedChats = [...chats]
    .filter(c => !c.archived)
    .sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });

  return (
    <ChatContext.Provider
      value={{
        chats: sortedChats,
        messages,
        activeChatId,
        loading,
        createChat,
        setActiveChat: setActiveChatId,
        sendMessage,
        deleteChat,
        renameChat,
        togglePinChat,
        archiveChat,
        resetChatState,
        refreshChats,
        openCuraForgeX,
        openWellip,
        openPlatform,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) {
    throw new Error("useChat must be used inside ChatProvider");
  }
  return ctx;
}

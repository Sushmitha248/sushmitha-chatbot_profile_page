import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { Chat, Message, ChatContextType } from "./chat.types";
import { chatService } from "@/services/chat/chat.service";

// TYPES
type ChatType =
  | "default"
  | "curaforge"
  | "wellip"
  | "platform";

type ExtendedChat = Chat & {
  type?: ChatType;
  pinned?: boolean;
  archived?: boolean;
};

// CONTEXT
const ChatContext = createContext<
  (ChatContextType & {
    openCuraForgeX: () => string;
    openWellip: () => string;
    openPlatform: () => string;
    renameChat: (chatId: string, title: string) => void;
    pinChat: (chatId: string) => void;
    archiveChat: (chatId: string) => void;
  }) | undefined
>(undefined);

// PROVIDER
export function ChatProvider({ children }: { children: ReactNode }) {
  const [chats, setChats] = useState<ExtendedChat[]>([]);
  const [messages, setMessages] = useState<
    Record<string, Message[]>
  >({});
  const [activeChatId, setActiveChatId] = useState<string | null>(
    null
  );

  // LOAD INITIAL DATA
  useEffect(() => {
    chatService.getChats().then(data => {
      setChats(data as ExtendedChat[]);
    });
  }, []);

  useEffect(() => {
    if (!activeChatId) return;

    if (messages[activeChatId]?.length > 0) return;

    chatService.getMessages(activeChatId).then(msgs => {
      setMessages(prev => ({
        ...prev,
        [activeChatId]: msgs,
      }));
    });
  }, [activeChatId]);

  // CREATE CHAT
  const createChat = (firstMessage?: string) => {
    const chatId = Date.now().toString();

    const newChat: ExtendedChat = {
      id: chatId,
      title: firstMessage
        ? firstMessage.slice(0, 40)
        : "New chat",
      type: "default",
      createdAt: Date.now(),
    };

    setChats(prev => [newChat, ...prev]);
    setMessages(prev => ({ ...prev, [chatId]: [] }));
    setActiveChatId(chatId);

    if (firstMessage) {
      sendMessage(chatId, firstMessage);
    }

    return chatId;
  };

  // PRESET CHAT HELPERS
  const createPresetChat = (
    type: ChatType,
    title: string
  ) => {
    const existing = chats.find(c => c.type === type);
    if (existing) {
      setActiveChatId(existing.id);
      return existing.id;
    }

    const chatId = Date.now().toString();

    const newChat: ExtendedChat = {
      id: chatId,
      title,
      type,
      createdAt: Date.now(),
    };

    setChats(prev => [newChat, ...prev]);
    setMessages(prev => ({ ...prev, [chatId]: [] }));
    setActiveChatId(chatId);

    return chatId;
  };

  const openCuraForgeX = () =>
    createPresetChat("curaforge", "CuraForgeX");

  const openWellip = () =>
    createPresetChat("wellip", "Wellip");

  const openPlatform = () =>
    createPresetChat("platform", "Platform");

  
  // CHAT ACTIONS
  const renameChat = (chatId: string, title: string) => {
    setChats(prev =>
      prev.map(c =>
        c.id === chatId ? { ...c, title } : c
      )
    );
  };

  const deleteChat = (chatId: string) => {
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

  const pinChat = (chatId: string) => {
    setChats(prev => {
      const chat = prev.find(c => c.id === chatId);
      if (!chat) return prev;

      return [
        { ...chat, pinned: true },
        ...prev.filter(c => c.id !== chatId),
      ];
    });
  };

  const togglePinChat = (chatId: string) => {
    setChats(prev =>
      prev.map(chat =>
        chat.id === chatId
          ? { ...chat, pinned: !chat.pinned }
          : chat
      )
    );
  };

  const archiveChat = (chatId: string) => {
    setChats(prev =>
      prev.map(c =>
        c.id === chatId ? { ...c, archived: true } : c
      )
    );
  };

  // SEND MESSAGE
  const sendMessage = async (
    chatId: string,
    content: string
  ) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      chatId,
      role: "user",
      content,
      createdAt: Date.now(),
    };

    setMessages(prev => ({
      ...prev,
      [chatId]: [...(prev[chatId] || []), userMessage],
    }));

    setChats(prev =>
      prev.map(chat =>
        chat.id === chatId &&
          (chat.title === "New chat" || chat.title.trim() === "")
          ? { ...chat, title: content.slice(0, 40) }
          : chat
      )
    );

    const aiMessage = await chatService.sendMessage(
      chatId,
      content
    );

    setMessages(prev => ({
      ...prev,
      [chatId]: [...(prev[chatId] || []), aiMessage],
    }));
  };

  // RESET
  const resetChatState = () => {
    setChats([]);
    setMessages({});
    setActiveChatId(null);
  };

  // PROVIDER VALUE
  return (
    <ChatContext.Provider
      value={{
        chats: chats.filter(c => !c.archived),
        messages,
        activeChatId,
        createChat,
        setActiveChat: setActiveChatId,
        sendMessage,
        deleteChat,
        resetChatState,
        renameChat,
        pinChat,
        togglePinChat,
        archiveChat,
        openCuraForgeX,
        openWellip,
        openPlatform,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

// HOOK
export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) {
    throw new Error(
      "useChat must be used inside ChatProvider"
    );
  }
  return ctx;
}

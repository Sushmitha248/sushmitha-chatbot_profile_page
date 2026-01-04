export type Chat = {
  id: string;
  title: string;
  createdAt: number;
  pinned?: boolean;
  archived?: boolean;
};

export type Message = {
  id: string;
  chatId: string;
  role: "user" | "assistant";
  content: string;
  createdAt: number;
};

export type ChatContextType = {
  chats: Chat[];
  messages: Record<string, Message[]>;
  activeChatId: string | null;

  createChat: (firstMessage?: string) => string;
  setActiveChat: (chatId: string) => void;
  sendMessage: (chatId: string, content: string) => Promise<void>;

  renameChat: (chatId: string, title: string) => void;
  togglePinChat: (chatId: string) => void;
  archiveChat: (chatId: string) => void;
  deleteChat: (chatId: string) => void;
  resetChatState: () => void;
};

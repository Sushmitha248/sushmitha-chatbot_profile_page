import { chatApi } from "./chat.api";
import { chatMockApi } from "./chat.mock";

// false = dummy, true = real backend
const USE_API = false;

export const chatService = USE_API ? chatApi : chatMockApi;

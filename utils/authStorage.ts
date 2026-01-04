import * as SecureStore from "expo-secure-store";
import { User } from "@/context/auth/auth.types";

const USER_KEY = "auth_user";
const TOKEN_KEY = "auth_token";

export const authStorage = {
  async save(user: User, token: string) {
    await SecureStore.setItemAsync(USER_KEY, JSON.stringify(user));
    await SecureStore.setItemAsync(TOKEN_KEY, token);
  },

  async load(): Promise<{ user: User; token: string } | null> {
    const user = await SecureStore.getItemAsync(USER_KEY);
    const token = await SecureStore.getItemAsync(TOKEN_KEY);

    if (!user || !token) return null;

    return {
      user: JSON.parse(user),
      token,
    };
  },

  async clear() {
    await SecureStore.deleteItemAsync(USER_KEY);
    await SecureStore.deleteItemAsync(TOKEN_KEY);
  },
};

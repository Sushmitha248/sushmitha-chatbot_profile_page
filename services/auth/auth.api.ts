import { User } from "@/context/auth/auth.types";
import { backendClient } from "@/services/client";
import { API_ROUTES } from "@/constants/api";
import * as SecureStore from "expo-secure-store";

type AuthResponse = {
  user: User;
  token: string;
};

const saveAuthToken = async (token: string) => {
  try {
    await SecureStore.setItemAsync("authToken", token);
  } catch (error) {
    console.error("Failed to save auth token:", error);
  }
};

const clearAuthToken = async () => {
  try {
    await SecureStore.deleteItemAsync("authToken");
  } catch (error) {
    console.error("Failed to clear auth token:", error);
  }
};

export const getAuthToken = async (): Promise<string | null> => {
  try {
    return await SecureStore.getItemAsync("authToken");
  } catch (error) {
    console.error("Failed to get auth token:", error);
    return null;
  }
};

export const authApi = {
  async login(email: string, password: string): Promise<AuthResponse> {
    try {
      const response = await backendClient.post<any>(
        API_ROUTES.auth.login,
        {
          username: email.toLowerCase(),
          password,
        },
        { includeAuth: false }
      );

      // Original N-Backend returns { message, user: { id, firstName, username } }
      const userData = response.user || response;

      return {
        user: {
          id: userData._id || userData.id || "",
          email: userData.username || email,
          name: userData.firstName || userData.name || email.split("@")[0],
          firstName: userData.firstName,
        },
        token: response.token || "", // May be empty for session-based auth
      };
    } catch (error: any) {
      const message = error?.message || "Login failed";
      throw new Error(message);
    }
  },

  async signup(
    name: string,
    email: string,
    password: string
  ): Promise<AuthResponse> {
    try {
      const response = await backendClient.post<any>(
        API_ROUTES.auth.signup,
        {
          firstName: name,
          username: email.toLowerCase(),
          password,
        },
        { includeAuth: false }
      );

      // Original N-Backend returns { user: { ... } }
      const userData = response.user || response;

      return {
        user: {
          id: userData._id || userData.id || "",
          email: userData.username || email,
          name: userData.firstName || name,
          firstName: userData.firstName || name,
        },
        token: response.token || "",
      };
    } catch (error: any) {
      const message = error?.message || error?.msg || "Signup failed";
      throw new Error(message);
    }
  },

  async forgotPassword(email: string): Promise<void> {
    try {
      await backendClient.post(
        API_ROUTES.auth.forgotPassword,
        { username: email.toLowerCase() },
        { includeAuth: false }
      );
    } catch (error: any) {
      throw new Error(error?.message || "Request failed");
    }
  },

  async logout(): Promise<void> {
    try {
      await backendClient.get(API_ROUTES.auth.logout);
    } catch (error) {
      // Ignore logout errors
    } finally {
      await clearAuthToken();
    }
  },

  async getProfile(): Promise<User> {
    try {
      const response = await backendClient.get<any>(API_ROUTES.auth.profile);
      const userData = response.user || response;

      return {
        id: userData._id || userData.id || "",
        email: userData.username || userData.email || "",
        name: userData.firstName || userData.name || "",
        firstName: userData.firstName,
        avatarUrl: userData.avatar || userData.avatarUrl,
      };
    } catch (error: any) {
      throw new Error(error?.message || "Failed to fetch profile");
    }
  },
};

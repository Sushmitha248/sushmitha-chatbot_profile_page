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

export const authApi = {
  async login(email: string, password: string): Promise<AuthResponse> {
    try {
      const response = await backendClient.post<any>(
        API_ROUTES.auth.login,
        {
          username: email, // Backend expects 'username' field
          password,
        },
        { includeAuth: false }
      );

      if (response.token) {
        await saveAuthToken(response.token);
      }

      return {
        user: response.user || {
          id: response.userId || "",
          email: email,
          name: response.firstName || email.split("@")[0],
        },
        token: response.token || "",
      };
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : "Login failed");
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
          username: email, // Backend expects 'username' field
          password,
        },
        { includeAuth: false }
      );

      if (response.token) {
        await saveAuthToken(response.token);
      }

      return {
        user: response.user || {
          id: response.userId || "",
          email: email,
          name: name,
        },
        token: response.token || "",
      };
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : "Signup failed");
    }
  },

  async forgotPassword(email: string): Promise<void> {
    try {
      await backendClient.post(
        API_ROUTES.auth.forgotPassword,
        { username: email }, // Backend expects 'username' field
        { includeAuth: false }
      );
    } catch (error) {
      throw new Error(
        error instanceof Error ? error.message : "Request failed"
      );
    }
  },

  async logout(): Promise<void> {
    try {
      await backendClient.get(API_ROUTES.auth.logout);
      await clearAuthToken();
    } catch (error) {
      await clearAuthToken();
    }
  },

  async getProfile(): Promise<User> {
    try {
      const response = await backendClient.get<any>(API_ROUTES.auth.profile);
      return {
        id: response._id || response.id || "",
        email: response.email || "",
        name: response.firstName || response.username || "",
      };
    } catch (error) {
      throw new Error(
        error instanceof Error ? error.message : "Failed to fetch profile"
      );
    }
  },
};

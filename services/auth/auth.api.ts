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

      if (response.token) {
        await saveAuthToken(response.token);
      }

      return {
        user: {
          id: response.user?.id || "",
          email: response.user?.email || email,
          name:
            response.user?.name ||
            response.user?.firstName ||
            email.split("@")[0],
          firstName: response.user?.firstName,
          lastName: response.user?.lastName,
          avatarUrl: response.user?.avatarUrl,
          plan: response.user?.plan || "free",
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
      // Split name into first and last name
      const nameParts = name.trim().split(" ");
      const firstName = nameParts[0];
      const lastName = nameParts.slice(1).join(" ") || undefined;

      const response = await backendClient.post<any>(
        API_ROUTES.auth.signup,
        {
          firstName,
          lastName,
          email: email.toLowerCase(),
          password,
        },
        { includeAuth: false }
      );

      if (response.token) {
        await saveAuthToken(response.token);
      }

      return {
        user: {
          id: response.user?.id || "",
          email: response.user?.email || email,
          name: response.user?.name || name,
          firstName: response.user?.firstName || firstName,
          lastName: response.user?.lastName || lastName,
          plan: response.user?.plan || "free",
        },
        token: response.token || "",
      };
    } catch (error: any) {
      // Handle password validation errors
      if (error.errors) {
        throw new Error(error.errors.join(", "));
      }
      throw new Error(error.message || "Signup failed");
    }
  },

  async forgotPassword(email: string): Promise<void> {
    try {
      await backendClient.post(
        API_ROUTES.auth.forgotPassword,
        { username: email.toLowerCase() },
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
      await backendClient.post(API_ROUTES.auth.logout, {});
    } catch (error) {
      // Ignore logout errors
    } finally {
      await clearAuthToken();
    }
  },

  async getProfile(): Promise<User> {
    try {
      const response = await backendClient.get<any>(API_ROUTES.auth.profile);
      return {
        id: response.user?.id || "",
        email: response.user?.email || "",
        name: response.user?.name || response.user?.firstName || "",
        firstName: response.user?.firstName,
        lastName: response.user?.lastName,
        avatarUrl: response.user?.avatarUrl,
        plan: response.user?.plan || "free",
      };
    } catch (error) {
      throw new Error(
        error instanceof Error ? error.message : "Failed to fetch profile"
      );
    }
  },

  async googleAuth(googleData: {
    googleId: string;
    email: string;
    firstName?: string;
    lastName?: string;
    avatarUrl?: string;
  }): Promise<AuthResponse> {
    try {
      const response = await backendClient.post<any>(
        "/auth/google/mobile",
        googleData,
        { includeAuth: false }
      );

      if (response.token) {
        await saveAuthToken(response.token);
      }

      return {
        user: {
          id: response.user?.id || "",
          email: response.user?.email || googleData.email,
          name: response.user?.name || googleData.firstName || "",
          firstName: response.user?.firstName || googleData.firstName,
          lastName: response.user?.lastName || googleData.lastName,
          avatarUrl: response.user?.avatarUrl || googleData.avatarUrl,
          plan: response.user?.plan || "free",
        },
        token: response.token || "",
      };
    } catch (error) {
      throw new Error(
        error instanceof Error ? error.message : "Google auth failed"
      );
    }
  },
};

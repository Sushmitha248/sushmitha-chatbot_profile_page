import { User } from "@/context/auth/auth.types";

const USE_DUMMY_AUTH = true;
const BASE_URL = "https://api-backend.com";

type AuthResponse = {
  user: User;
  token: string;
};

// DUMMY HELPERS
const fakeDelay = () =>
  new Promise(res => setTimeout(res, 800));

const DUMMY_USER: User = {
  id: "user_1",
  email: "test@gmail.com",
  name: "Test User",
};

// API
export const authApi = {
  async login(
    email: string,
    password: string
  ): Promise<AuthResponse> {
    if (USE_DUMMY_AUTH) {
      await fakeDelay();

      if (
        email !== "test@gmail.com" ||
        password !== "12345"
      ) {
        throw new Error("Invalid email or password");
      }

      return {
        user: DUMMY_USER,
        token: "dummy-token-123",
      };
    }

    return request<AuthResponse>(`${BASE_URL}/auth/login`, {
      method: "POST",
      body: { email, password },
    });
  },

  // SIGN UP
  async signup(
    name: string,
    email: string,
    password: string
  ): Promise<AuthResponse> {
    if (USE_DUMMY_AUTH) {
      await fakeDelay();

      return {
        user: {
          ...DUMMY_USER,
          name,
          email,
        },
        token: "dummy-token-123",
      };
    }

    return request<AuthResponse>(`${BASE_URL}/auth/signup`, {
      method: "POST",
      body: { name, email, password },
    });
  },

  // FORGET PASSWORD
  async forgotPassword(email: string): Promise<void> {
    if (USE_DUMMY_AUTH) {
      await fakeDelay();

      if (!email.includes("@")) {
        throw new Error("Enter a valid email");
      }

      return;
    }

    await request(`${BASE_URL}/auth/forgot-password`, {
      method: "POST",
      body: { email },
    });
  },
};

// REQUEST HANDLER 
async function request<T = void>(
  url: string,
  options?: {
    method?: "GET" | "POST" | "PUT" | "DELETE";
    body?: any;
    token?: string;
  }
): Promise<T> {
  const res = await fetch(url, {
    method: options?.method ?? "GET",
    headers: {
      "Content-Type": "application/json",
      ...(options?.token && {
        Authorization: `Bearer ${options.token}`,
      }),
    },
    body: options?.body
      ? JSON.stringify(options.body)
      : undefined,
  });

  if (!res.ok) {
    const msg = await res.text();
    throw new Error(msg || "Request failed");
  }

  if (res.status === 204) {
    return undefined as T;
  }

  return (await res.json()) as T;
}
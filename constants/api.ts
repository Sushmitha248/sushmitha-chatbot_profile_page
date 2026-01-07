const API_ENV = process.env.EXPO_PUBLIC_API_ENV || "development";

const API_ENDPOINTS = {
  development: {
    backend: "http://localhost:8080",
    mvpBackend: "http://localhost:9000",
    mvpServer: "http://localhost:4000",
  },
  staging: {
    backend: "https://api-staging.nirveonx.com",
    mvpBackend: "https://mvp-backend-staging.nirveonx.com",
    mvpServer: "https://mvp-server-staging.nirveonx.com",
  },
  production: {
    backend: "https://api.nirveonx.com",
    mvpBackend: "https://nirveonx-mvp-backend.onrender.com",
    mvpServer: "https://nirveonx-mvp.onrender.com",
  },
};

const config =
  API_ENDPOINTS[API_ENV as keyof typeof API_ENDPOINTS] ||
  API_ENDPOINTS.development;

export const API_BASE_URLS = {
  BACKEND: config.backend,
  MVP_BACKEND: config.mvpBackend,
  MVP_SERVER: config.mvpServer,
};

export const API_ROUTES = {
  auth: {
    login: "/auth/login",
    signup: "/auth/local", // Original N-Backend route
    logout: "/auth/logout",
    profile: "/auth/user",
    googleAuth: "/auth/google",
    forgotPassword: "/auth/forgot-password",
    resetPassword: "/auth/reset-password",
  },
  chats: {
    list: "/api/chats",
    create: "/api/chats",
    detail: "/api/chats/:id",
    update: "/api/chats/:id",
    delete: "/api/chats/:id",
  },
  messages: {
    list: "/api/messages/:chatId",
    send: "/api/messages/:chatId",
  },
};

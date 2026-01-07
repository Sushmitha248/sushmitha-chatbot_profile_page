const API_ENV = process.env.EXPO_PUBLIC_API_ENV || "development";

const API_ENDPOINTS = {
  development: {
    backend: "http://localhost:5000",
    mvpBackend: "http://localhost:9000",
    mvpServer: "http://localhost:4000", // MCP Server - Fixed port!
  },
  staging: {
    backend: "https://api-staging.nirveonx.com",
    mvpBackend: "https://mvp-backend-staging.nirveonx.com",
    mvpServer: "https://mvp-server-staging.nirveonx.com",
  },
  production: {
    backend: "https://api.nirveonx.com",
    mvpBackend: "https://mvp-backend.nirveonx.com",
    mvpServer: "https://mvp-server.nirveonx.com",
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
    signup: "/auth/local",
    logout: "/auth/logout",
    profile: "/auth/user",
    googleAuth: "/auth/google",
    forgotPassword: "/auth/forgot-password",
  },
  teams: {
    list: "/teams",
    detail: "/teams/:id",
    create: "/teams",
    update: "/teams/:id",
    delete: "/teams/:id",
  },
  companies: {
    list: "/companies",
    detail: "/companies/:id",
    reviews: "/companies/:id/reviews",
  },
  certificates: {
    list: "/certificates",
    verify: "/certificates/verify",
  },
  games: {
    stats: "/games/stats",
    bubble: "/games/bubble",
  },
  ambulance: {
    getByCity: "/get-city-ambulance",
  },
};

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { AuthContextType, User } from "./auth.types";
import { authApi } from "@/services/auth/auth.api";
import { authStorage } from "@/utils/authStorage";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthState = {
  user: User | null;
  token: string | null;
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<AuthState>({
    user: null,
    token: null,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Restore auth on app start
  useEffect(() => {
    (async () => {
      try {
        const savedAuth = await authStorage.load();
        if (savedAuth?.token) {
          setAuth(savedAuth);
          // Try to refresh user data
          try {
            const user = await authApi.getProfile();
            setAuth(prev => ({ ...prev, user }));
            await authStorage.save(user, savedAuth.token);
          } catch {
            // Token might be expired, clear auth
            await authStorage.clear();
            setAuth({ user: null, token: null });
          }
        }
      } catch {
        // silent fail
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Helpers
  const startLoading = () => {
    setLoading(true);
    setError(null);
  };

  const stopLoading = () => {
    setLoading(false);
  };

  const handleError = (err: unknown, fallback: string) => {
    const message = err instanceof Error ? err.message : fallback;
    setError(message);
    throw new Error(message);
  };

  // Login
  const login = async (email: string, password: string) => {
    try {
      startLoading();

      if (!email || !password) {
        throw new Error("Email and password are required");
      }

      const res = await authApi.login(email, password);

      setAuth({
        user: res.user,
        token: res.token,
      });
      await authStorage.save(res.user, res.token);
    } catch (err) {
      handleError(err, "Login failed");
    } finally {
      stopLoading();
    }
  };

  // Signup
  const signup = async (name: string, email: string, password: string) => {
    try {
      startLoading();

      if (!name || !email || !password) {
        throw new Error("All fields are required");
      }

      const res = await authApi.signup(name, email, password);

      setAuth({
        user: res.user,
        token: res.token,
      });
      await authStorage.save(res.user, res.token);
    } catch (err) {
      handleError(err, "Signup failed");
    } finally {
      stopLoading();
    }
  };

  // Forgot password
  const forgotPassword = async (email: string) => {
    try {
      startLoading();

      if (!email) {
        throw new Error("Email is required");
      }

      await authApi.forgotPassword(email);
    } catch (err) {
      handleError(err, "Failed to send reset link");
    } finally {
      stopLoading();
    }
  };

  // Logout
  const logout = async () => {
    try {
      await authApi.logout();
    } catch {
      // ignore logout API errors
    }
    await authStorage.clear();
    setAuth({
      user: null,
      token: null,
    });
  };

  // Refresh user data
  const refreshUser = async () => {
    if (!auth.token) return;
    
    try {
      const user = await authApi.getProfile();
      setAuth(prev => ({ ...prev, user }));
      if (auth.token) {
        await authStorage.save(user, auth.token);
      }
    } catch (err) {
      console.error("Failed to refresh user:", err);
    }
  };

  const clearError = () => setError(null);

  return (
    <AuthContext.Provider
      value={{
        user: auth.user,
        token: auth.token,
        isAuthenticated: !!auth.user && !!auth.token,
        loading,
        error,
        login,
        signup,
        forgotPassword,
        logout,
        clearError,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
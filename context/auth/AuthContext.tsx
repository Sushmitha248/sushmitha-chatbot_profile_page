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


  // RESTORE AUTH ON APP START
  useEffect(() => {
    (async () => {
      try {
        const savedAuth = await authStorage.load();
        if (savedAuth) {
          setAuth(savedAuth);
        }
      } catch {
        // silent fail
      } finally {
        setLoading(false);
      }
    })();
  }, []);


  // HELPERS
  const startLoading = () => {
    setLoading(true);
    setError(null);
  };

  const stopLoading = () => {
    setLoading(false);
  };

  const handleError = (err: unknown, fallback: string) => {
    if (err instanceof Error) {
      setError(err.message);
      throw err;
    }
    setError(fallback);
    throw new Error(fallback);
  };


  // LOGIN
  const login = async (email: string, password: string) => {
    try {
      startLoading();

      if (!email || !password) {
        throw new Error("Email and password are required");
      }

      const res = await authApi.login(email, password);

      const nextAuth = {
        user: res.user,
        token: res.token,
      };

      setAuth(nextAuth);
      await authStorage.save(res.user, res.token);
    } catch (err) {
      handleError(err, "Login failed");
    } finally {
      stopLoading();
    }
  };

  // SIGNUP
  const signup = async (
    name: string,
    email: string,
    password: string
  ) => {
    try {
      startLoading();

      if (!name || !email || !password) {
        throw new Error("All fields are required");
      }

      const res = await authApi.signup(name, email, password);

      const nextAuth = {
        user: res.user,
        token: res.token,
      };

      setAuth(nextAuth);
      await authStorage.save(res.user, res.token);
    } catch (err) {
      handleError(err, "Signup failed");
    } finally {
      stopLoading();
    }
  };

  // FORGOT PASSWORD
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

  // LOGOUT
  const logout = async () => {
    await authStorage.clear();
    setAuth({
      user: null,
      token: null,
    });
  };

  const clearError = () => setError(null);

  // CONTEXT VALUE
  return (
    <AuthContext.Provider
      value={{
        user: auth.user,
        token: auth.token,
        isAuthenticated: !!auth.user,
        loading,
        error,
        login,
        signup,
        forgotPassword,
        logout,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// HOOK
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
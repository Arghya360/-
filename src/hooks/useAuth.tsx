// ============================================================
// src/hooks/useAuth.tsx
// Auth context — no Supabase, uses your REST API
// ============================================================
import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { authService } from "@/services/authService";
import type { User } from "@/models/User";

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signUp: (name: string, email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // On mount: restore session from token
  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    if (!token) {
      setLoading(false);
      return;
    }
    authService
      .getProfile()
      .then(setUser)
      .catch(() => localStorage.removeItem("auth_token"))
      .finally(() => setLoading(false));
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      const data = await authService.login(email, password);
      localStorage.setItem("auth_token", data.token);
      setUser(data.user);
      return { error: null };
    } catch (err: any) {
      return { error: err.message ?? "Login failed" };
    }
  };

  const signUp = async (name: string, email: string, password: string) => {
    try {
      const data = await authService.register({ name, email, password });
      localStorage.setItem("auth_token", data.token);
      setUser(data.user);
      return { error: null };
    } catch (err: any) {
      return { error: err.message ?? "Registration failed" };
    }
  };

  const signOut = () => {
    authService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAdmin: user?.role === "admin",
        loading,
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}

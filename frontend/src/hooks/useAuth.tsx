import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { api } from "@/lib/api";
import { toast } from "sonner";

type UserRole = "patient" | "psychologist";

type AuthUser = {
  id: string;
  email: string;
  fullName?: string | null;
};

type LoginResponse = {
  token: string;
  role: UserRole;
  user: AuthUser;
};

type MeResponse = {
  role: UserRole;
  user: AuthUser;
};

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  userRole: UserRole | null;

  signUp: (
    email: string,
    password: string,
    role: UserRole,
    fullName?: string,
    crp?: string
  ) => Promise<{ error: Error | null }>;

  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;

  signInAnonymously: () => Promise<{ error: Error | null }>;

  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function getToken() {
  return localStorage.getItem("auth_token");
}

function setAuthStorage(token: string, role: UserRole, user: AuthUser) {
  localStorage.setItem("auth_token", token);
  localStorage.setItem("auth_role", role);
  localStorage.setItem("auth_user", JSON.stringify(user));
}

function clearAuthStorage() {
  localStorage.removeItem("auth_token");
  localStorage.removeItem("auth_role");
  localStorage.removeItem("auth_user");
}

function readUserFromStorage(): AuthUser | null {
  try {
    const raw = localStorage.getItem("auth_user");
    if (!raw) return null;
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(() => readUserFromStorage());
  const [userRole, setUserRole] = useState<UserRole | null>(() => {
    const role = localStorage.getItem("auth_role");
    return role === "patient" || role === "psychologist" ? role : null;
  });
  const [loading, setLoading] = useState(true);

  // Ao abrir o app: se tem token, tenta validar no backend
  useEffect(() => {
    const bootstrap = async () => {
      const token = getToken();
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const me = await api<MeResponse>("/auth/me", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUser(me.user);
        setUserRole(me.role);
        localStorage.setItem("auth_role", me.role);
        localStorage.setItem("auth_user", JSON.stringify(me.user));
      } catch {
        // token inválido/expirado ou endpoint ainda não existe
        clearAuthStorage();
        setUser(null);
        setUserRole(null);
      } finally {
        setLoading(false);
      }
    };

    bootstrap();
  }, []);

  const signIn = async (email: string, password: string): Promise<{ error: Error | null }> => {
    try {
      const data = await api<LoginResponse>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      setAuthStorage(data.token, data.role, data.user);
      setUser(data.user);
      setUserRole(data.role);

      return { error: null };
    } catch (err: unknown) {
      let message = "Erro ao fazer login. Tente novamente.";

      if (err instanceof Error) {
        const lower = err.message.toLowerCase();
        if (lower.includes("401") || lower.includes("unauthorized")) message = "E-mail ou senha incorretos";
        else if (lower.includes("failed to fetch")) message = "Não consegui conectar no servidor (backend).";
      }

      toast.error(message);
      return { error: err instanceof Error ? err : new Error(message) };
    }
  };

  const signUp = async (
    email: string,
    password: string,
    role: UserRole,
    fullName?: string,
    crp?: string
  ): Promise<{ error: Error | null }> => {
    try {
      // Ajuste o payload conforme seu backend
      const data = await api<LoginResponse>("/auth/register", {
        method: "POST",
        body: JSON.stringify({ email, password, role, fullName, crp }),
      });

      // Se seu backend não retorna token no register, você pode só retornar {error:null}
      // e pedir pro usuário logar depois.
      if (data?.token) {
        setAuthStorage(data.token, data.role, data.user);
        setUser(data.user);
        setUserRole(data.role);
      }

      toast.success("Conta criada com sucesso!");
      return { error: null };
    } catch (err: unknown) {
      toast.error("Erro ao criar conta. Tente novamente.");
      return { error: err instanceof Error ? err : new Error("Erro ao criar conta") };
    }
  };

  const signInAnonymously = async (): Promise<{ error: Error | null }> => {
    // Se você quiser MESMO fazer anônimo no backend, crie endpoint /auth/anonymous.
    // Por enquanto, isso só “loga local” para liberar tela sem quebrar.
    try {
      const anonUser: AuthUser = {
        id: `anon_${Date.now()}`,
        email: "anon@local",
        fullName: "Anônimo",
      };

      // Token fake só pra passar no ProtectedRoute (se você estiver checando token)
      // Se seu ProtectedRoute checar /auth/me, isso não vai funcionar (aí precisa endpoint real).
      localStorage.setItem("auth_token", "anonymous-local-token");
      localStorage.setItem("auth_role", "patient");
      localStorage.setItem("auth_user", JSON.stringify(anonUser));

      setUser(anonUser);
      setUserRole("patient");

      return { error: null };
    } catch (err: unknown) {
      return { error: err instanceof Error ? err : new Error("Erro ao entrar anonimamente") };
    }
  };

  const signOut = async () => {
    clearAuthStorage();
    setUser(null);
    setUserRole(null);
  };

  const value = useMemo<AuthContextType>(
    () => ({
      user,
      loading,
      userRole,
      signUp,
      signIn,
      signInAnonymously,
      signOut,
    }),
    [user, loading, userRole]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
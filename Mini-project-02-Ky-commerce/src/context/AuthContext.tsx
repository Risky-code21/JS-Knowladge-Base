import { createContext, useContext, useState, type ReactNode } from "react";
import { authService, type SessionUser } from "../services/authService";

interface AuthContextType {
  user: SessionUser | null;
  isLogin: boolean;
  login: (email: string, password: string) => void;
  logOut: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthContextProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(() => {
    const existingSession = authService.getSession();
    console.log(existingSession);
    return existingSession;
  });

  // Jangan pernah menaruh state untuk handle perubahan yang terjadi pada input atau uncontrolled element, agar pengguna state pada useContext lainnya tidak melakukan re-render yang tidak perlu
  // const [email, setEmail] = useState<string>("");

  // Menggunakan exception pada param password, karena password tidak diperlukan untuk membuat demo login ini
  const login = (email: string, _password: string) => {
    const data: SessionUser = { email, name: "risky" };
    authService.saveSession(data);
    setUser(data);
  };

  const logOut = () => {
    authService.clearSession();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLogin: user !== null,
        login,
        logOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Hook untuk menangani insiasi context pada child element serta fallback yang digunakan untuk handle ketika context tersebut tidak tersedia
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth harus dipakai didalam AuthConetxtProvider");
  }
  return context;
}

import { createContext, useContext, useState, type ReactNode } from "react";
import { authService } from "../services/authService";
import type {
  AuthFormValues,
  ProfileFormValues,
  User,
} from "../schemas/userSchema";

interface AuthContextType {
  user: User | null;
  isLogin: boolean;
  login: (payload: AuthFormValues) => void;
  updateProfile: (payload: ProfileFormValues) => boolean;
  logOut: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthContextProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const existingSession = authService.getSession();
    return existingSession;
  });

  // Jangan pernah menaruh state untuk handle perubahan yang terjadi pada input atau uncontrolled element, agar pengguna state pada useContext lainnya tidak melakukan re-render yang tidak perlu
  // const [email, setEmail] = useState<string>("");

  // Menggunakan exception pada param password, karena password tidak diperlukan untuk membuat demo login ini
  const login = (payload: AuthFormValues) => {
    const data: User = {
      id: `user-${Date.now()}`,
      name: payload.email.split("@")[0],
      email: payload.email,
      phone: "",
      address: "",
    };

    authService.saveSession(data);
    setUser(data);
  };

  // Handler untuk membantu pembuatan object yang akan dilempar kedalam servie untuk memperbaiki data
  const updateProfile = (payload: ProfileFormValues) => {
    const data = authService.updateProfile(payload);
    if (!data) return false;
    setUser(data);
    return true;
  };

  // Logout dan menghapus sesi pengguna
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
        updateProfile,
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

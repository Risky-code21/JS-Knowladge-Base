import { createContext, type ReactNode } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

export const AuthContext = createContext<boolean | null>(null);

export function AuthContextProvider({ children }: { children: ReactNode }) {
  const { exists: statusLogin } = useLocalStorage("user-example");

  return (
    <AuthContext.Provider value={statusLogin}>{children}</AuthContext.Provider>
  );
}

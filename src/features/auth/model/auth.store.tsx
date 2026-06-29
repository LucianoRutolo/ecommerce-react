import { storage } from "@/shared/lib/storage";
import { createContext, useContext, useState } from "react";

interface AuthContextType {
  user: any;
  login: (user: any) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: any) => {
  const [user, setUser] = useState(storage.get("user"));

  const login = (data: any) => {
    setUser(data);
    storage.set("user", data);
  };

  const logout = () => {
    setUser(null);
    storage.remove("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthStore = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("AuthProvider missing");
  return ctx;
};

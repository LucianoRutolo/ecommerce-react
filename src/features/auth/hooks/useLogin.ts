import { useState } from "react";
import { login } from "../api/auth.api";
import { useAuthStore } from "../model/auth.store";

export const useLogin = () => {
  const { login: setUser } = useAuthStore();
  const [loading, setLoading] = useState(false);

  const handleLogin = async (username: string, password: string) => {
    setLoading(true);
    try {
      const data = await login(username, password);
      setUser(data);
    } finally {
      setLoading(false);
    }
  };

  return { handleLogin, loading };
};

import { http } from "@/shared/api/http";

export const login = async (username: string, password: string) =>
  http("https://dummyjson.com/auth/login", {
    method: "POST",
    body: JSON.stringify({
      username,
      password,
      expiresInMins: 60,
    }),
  });

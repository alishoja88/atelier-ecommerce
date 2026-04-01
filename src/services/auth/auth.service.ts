import { apiClient } from "@/services/api/client";
import type { AuthTokens, LoginCredentials, User } from "@/types";

export const authService = {
  login: async (credentials: LoginCredentials): Promise<AuthTokens> => {
    const { data } = await apiClient.post<AuthTokens>(
      "/auth/login",
      credentials
    );
    return data;
  },

  getProfile: async (): Promise<User> => {
    const { data } = await apiClient.get<User>("/auth/profile");
    return data;
  },

  refreshToken: async (refreshToken: string): Promise<AuthTokens> => {
    const { data } = await apiClient.post<AuthTokens>("/auth/refresh-token", {
      refreshToken,
    });
    return data;
  },
};

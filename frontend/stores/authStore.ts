import { create } from "zustand";
import * as SecureStore from "expo-secure-store";
import { AuthTokens, User } from "@/types";

interface AuthStore {
  user: User | null;
  tokens: AuthTokens | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setAuth: (user: User, tokens: AuthTokens) => Promise<void>;
  loadAuth: () => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  tokens: null,
  isAuthenticated: false,
  isLoading: true,

  setAuth: async (user, tokens) => {
    await SecureStore.setItemAsync("auth_tokens", JSON.stringify(tokens));
    await SecureStore.setItemAsync("auth_user", JSON.stringify(user));
    set({ user, tokens, isAuthenticated: true, isLoading: false });
  },

  loadAuth: async () => {
    try {
      const tokensRaw = await SecureStore.getItemAsync("auth_tokens");
      const userRaw = await SecureStore.getItemAsync("auth_user");
      if (tokensRaw && userRaw) {
        set({
          tokens: JSON.parse(tokensRaw),
          user: JSON.parse(userRaw),
          isAuthenticated: true,
          isLoading: false,
        });
      } else {
        set({ isLoading: false });
      }
    } catch {
      set({ isLoading: false });
    }
  },

  logout: async () => {
    await SecureStore.deleteItemAsync("auth_tokens");
    await SecureStore.deleteItemAsync("auth_user");
    set({ user: null, tokens: null, isAuthenticated: false });
  },
}));

import api from "@/lib/axios";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAuthStore = create(
  persist(
    (set) => ({
      // --- State ---
      user: null, // { displayName, ... }
      accessToken: null,
      isLoading: false,
      error: null,

      // --- Setters nội bộ (dùng cho axios interceptor) ---
      setAccessToken: (token) => set({ accessToken: token }),

      clearAuth: () => set({ user: null, accessToken: null }),

      // --- Actions ---
      signUp: async (username, password, displayName) => {
        set({ isLoading: true, error: null });
        try {
          await api.post("/auth/signup", { username, password, displayName });
          return { success: true };
        } catch (err) {
          const message = err.response?.data?.message || "Đăng ký thất bại.";
          set({ error: message });
          return { success: false, message };
        } finally {
          set({ isLoading: false });
        }
      },

      signIn: async (username, password) => {
        set({ isLoading: true, error: null });
        try {
          const { data } = await api.post("/auth/signin", {
            username,
            password,
          });
          set({
            accessToken: data.accessToken,
            user: { displayName: data.message }, // hoặc parse từ JWT
          });
          return { success: true };
        } catch (err) {
          const message = err.response?.data?.message || "Đăng nhập thất bại.";
          set({ error: message });
          return { success: false, message };
        } finally {
          set({ isLoading: false });
        }
      },

      signOut: async () => {
        set({ isLoading: true });
        try {
          await api.post("/auth/signout");
        } finally {
          set({ user: null, accessToken: null, isLoading: false });
        }
      },

      refreshToken: async () => {
        try {
          const { data } = await api.post("/auth/refresh");
          set({ accessToken: data.accessToken });
          return true;
        } catch {
          set({ user: null, accessToken: null });
          return false;
        }
      },
    }),
    {
      name: "auth-storage",
      // Chỉ persist những field cần thiết, KHÔNG persist accessToken vào localStorage
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
      }),
    },
  ),
);

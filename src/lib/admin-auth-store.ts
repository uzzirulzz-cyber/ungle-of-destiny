"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AdminUser {
  username: string;
  role: string;
}

interface AdminAuthState {
  isAuthenticated: boolean;
  token: string | null;
  user: AdminUser | null;
  login: (username: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
}

export const useAdminAuth = create<AdminAuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      token: null,
      user: null,

      login: async (username, password) => {
        try {
          const res = await fetch("/api/admin/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password }),
          });
          const data = await res.json();
          if (data.ok) {
            set({ isAuthenticated: true, token: data.token, user: data.admin });
            return { ok: true };
          }
          return { ok: false, error: data.error || "Login failed" };
        } catch {
          return { ok: false, error: "Network error" };
        }
      },

      logout: () => set({ isAuthenticated: false, token: null, user: null }),
    }),
    {
      name: "jungle-admin-auth",
      version: 1,
    },
  ),
);

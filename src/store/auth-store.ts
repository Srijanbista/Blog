"use client";

import { create } from "zustand";
import { AuthCredentials, AuthResponse, AuthUser, RegisterInput } from "@/types/auth";
import { STORAGE_KEYS } from "@/lib/constants";
import { safeStorage } from "@/lib/storage";

type StoredUser = AuthUser & { password: string };

type AuthState = {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  hydrated: boolean;
  login: (payload: AuthCredentials) => Promise<AuthResponse>;
  register: (payload: RegisterInput) => Promise<AuthResponse>;
  logout: () => void;
  hydrate: () => void;
};

const encode = (value: string) => {
  if (typeof window !== "undefined" && typeof window.btoa === "function") {
    return window.btoa(value);
  }
  const globalBtoa = (globalThis as typeof globalThis & { btoa?: (value: string) => string }).btoa;
  if (globalBtoa) {
    return globalBtoa(value);
  }
  if (typeof Buffer !== "undefined") {
    return Buffer.from(value, "utf-8").toString("base64");
  }
  return value;
};

const buildToken = (email: string) => encode(`${email}-${Date.now()}`);

const getStoredUsers = (): StoredUser[] =>
  safeStorage.get<StoredUser[]>(STORAGE_KEYS.USERS) ?? [];

const saveUsers = (users: StoredUser[]) =>
  safeStorage.set(STORAGE_KEYS.USERS, users);

const createId = () => {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  loading: false,
  error: null,
  hydrated: false,
  hydrate: () => {
    const cached = safeStorage.get<AuthResponse>(STORAGE_KEYS.AUTH);
    if (cached) {
      set({ user: cached.user, token: cached.token, hydrated: true });
    } else {
      set({ hydrated: true });
    }
  },
  login: async ({ email, password }) => {
    set({ loading: true, error: null });
    try {
      const users = getStoredUsers();
      const match = users.find((user) => user.email === email);
      if (!match || match.password !== encode(password)) {
        throw new Error("Invalid credentials");
      }
      const authPayload: AuthResponse = {
        user: { id: match.id, name: match.name, email: match.email },
        token: buildToken(email),
      };
      safeStorage.set(STORAGE_KEYS.AUTH, authPayload);
      set({ user: authPayload.user, token: authPayload.token, loading: false });
      return authPayload;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Login failed";
      set({ error: message, loading: false });
      throw new Error(message);
    }
  },
  register: async ({ name, email, password }) => {
    set({ loading: true, error: null });
    try {
      const users = getStoredUsers();
      const exists = users.some((user) => user.email === email);
      if (exists) {
        throw new Error("Email already registered");
      }
      const newUser: StoredUser = {
        id: createId(),
        name,
        email,
        password: encode(password),
      };
      saveUsers([...users, newUser]);
      const authPayload: AuthResponse = {
        user: { id: newUser.id, name: newUser.name, email: newUser.email },
        token: buildToken(email),
      };
      safeStorage.set(STORAGE_KEYS.AUTH, authPayload);
      set({ user: authPayload.user, token: authPayload.token, loading: false });
      return authPayload;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Registration failed";
      set({ error: message, loading: false });
      throw new Error(message);
    }
  },
  logout: () => {
    safeStorage.remove(STORAGE_KEYS.AUTH);
    set({ user: null, token: null });
  },
}));


"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo } from "react";
import { toast } from "react-hot-toast";
import { AUTH_REDIRECTS } from "@/lib/constants";
import { useAuthStore } from "@/store/auth-store";
import { AuthCredentials, RegisterInput } from "@/types/auth";

export const useAuth = () => {
  const router = useRouter();
  const { user, token, login, register, logout, loading, error, hydrated, hydrate } =
    useAuthStore();

  useEffect(() => {
    if (!hydrated) {
      hydrate();
    }
  }, [hydrate, hydrated]);

  const isAuthenticated = useMemo(() => Boolean(token), [token]);

  const handleLogin = async (values: AuthCredentials) => {
    try {
      await login(values);
      toast.success("Welcome back 👋");
      router.replace(AUTH_REDIRECTS.afterLogin);
      return true;
    } catch (authError) {
      const message =
        authError instanceof Error ? authError.message : "Unable to login";
      toast.error(message);
      return false;
    }
  };

  const handleRegister = async (values: RegisterInput) => {
    try {
      await register(values);
      toast.success("Account created!");
      router.replace(AUTH_REDIRECTS.afterLogin);
      return true;
    } catch (authError) {
      const message =
        authError instanceof Error ? authError.message : "Unable to register";
      toast.error(message);
      return false;
    }
  };

  const handleLogout = () => {
    logout();
    router.push(AUTH_REDIRECTS.afterLogout);
  };

  return {
    user,
    token,
    loading,
    error,
    hydrated,
    isAuthenticated,
    login: handleLogin,
    register: handleRegister,
    logout: handleLogout,
  };
};


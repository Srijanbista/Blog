"use client";

import { useRouter } from "next/navigation";
import { ReactNode, useEffect } from "react";
import { AUTH_REDIRECTS } from "@/lib/constants";
import { useAuth } from "@/hooks/useAuth";
import { Loader } from "@/components/ui/Loader";

type ProtectedRouteProps = {
  children: ReactNode;
};

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const router = useRouter();
  const { isAuthenticated, hydrated, loading } = useAuth();

  useEffect(() => {
    if (hydrated && !loading && !isAuthenticated) {
      router.replace(AUTH_REDIRECTS.login);
    }
  }, [hydrated, isAuthenticated, loading, router]);

  if (!hydrated || loading) {
    return <Loader label="Checking authentication..." />;
  }

  if (!isAuthenticated) {
    return <Loader label="Redirecting..." />;
  }

  return <>{children}</>;
};


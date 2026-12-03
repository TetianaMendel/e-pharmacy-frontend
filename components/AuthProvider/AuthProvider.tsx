"use client";

import { useEffect, type ReactNode } from "react";
import { isAxiosError } from "axios";
import { getUserInfo } from "@/lib/api/clientApi";
import { useAuthStore } from "@/lib/store/authStore";

interface AuthProviderProps {
  children: ReactNode;
}

export default function AuthProvider({
  children,
}: AuthProviderProps) {
  const setUser = useAuthStore((state) => state.setUser);
  const clearUser = useAuthStore((state) => state.clearUser);
  const setLoading = useAuthStore(
    (state) => state.setLoading
  );
  const setInitialized = useAuthStore(
    (state) => state.setInitialized
  );

  useEffect(() => {
    let ignore = false;

    const checkAuth = async () => {
      try {
        const user = await getUserInfo();

        if (!ignore) {
          setUser(user);
        }
      } catch (error) {
        if (ignore) return;

        if (
          isAxiosError(error) &&
          error.response?.status === 401
        ) {
          clearUser();
          return;
        }

        setLoading(false);
        setInitialized(true);

        console.error(
          "Failed to restore authentication session:",
          error
        );
      }
    };

    checkAuth();

    return () => {
      ignore = true;
    };
  }, [setUser, clearUser, setLoading, setInitialized]);

  return <>{children}</>;
}
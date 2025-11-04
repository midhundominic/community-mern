"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { authServices } from "@/Services/authServices";
import { User } from "@/types/User";
import toast from "react-hot-toast";

interface AuthGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  redirectTo?: string;
}

export default function AuthGuard({
  children,
  requireAuth = true,
  redirectTo = "/",
}: AuthGuardProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Check if there's a token in URL params (from LinkedIn callback)
        const token = searchParams.get("token");
        const success = searchParams.get("success");

        if (token && success === "true") {
          // Store the token and verify it
          authServices.setToken(token);
          const response = await authServices.verifyToken();
          authServices.setUser(response.user);
          setUser(response.user);
          setIsAuthenticated(true);

          // Clean up URL params
          const url = new URL(window.location.href);
          url.searchParams.delete("token");
          url.searchParams.delete("success");
          window.history.replaceState({}, "", url.toString());

          toast.success("Successfully signed in!");
        } else if (authServices.isAuthenticated()) {
          // Verify existing token
          try {
            // Try to load from localStorage first
            const localUser = authServices.getUser();

            if (localUser) {
              setUser(localUser);
              setIsAuthenticated(true);
            } else {
              // Fallback to verifying token
              const response = await authServices.verifyToken();
              authServices.setUser(response.user);
              setUser(response.user);
              setIsAuthenticated(true);
            }
          } catch (error: any) {
            console.error("Token verification failed:", error);
            // Token is invalid or network error, remove it
            authServices.removeToken();
            setIsAuthenticated(false);
            setUser(null);

            // Only show error if it's not a network error
            if (
              error.response?.status === 401 ||
              error.response?.status === 403
            ) {
              toast.error("Session expired. Please sign in again.");
            }
          }
        } else {
          setIsAuthenticated(false);
          setUser(null);
        }
      } catch (error) {
        console.error("Auth check error:", error);
        authServices.removeToken();
        setIsAuthenticated(false);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [searchParams]);

  useEffect(() => {
    if (!isLoading) {
      if (requireAuth && !isAuthenticated) {
        router.push(redirectTo);
      }
    }
  }, [isLoading, isAuthenticated, requireAuth, redirectTo, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (requireAuth && !isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}

// Hook to use auth context
export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      if (authServices.isAuthenticated()) {
        try {
          const response = await authServices.verifyToken();
          setUser(response.user);
          setIsAuthenticated(true);
        } catch (error: any) {
          console.error("Token verification failed:", error);
          authServices.removeToken();
          setIsAuthenticated(false);
          setUser(null);

          // Only show error if it's not a network error
          if (
            error.response?.status === 401 ||
            error.response?.status === 403
          ) {
            toast.error("Session expired. Please sign in again.");
          }
        }
      } else {
        setIsAuthenticated(false);
        setUser(null);
      }
    };

    checkAuth();
  }, []);

  const signOut = () => {
    authServices.removeToken();
    setIsAuthenticated(false);
    setUser(null);
    window.location.href = "/";
  };

  return {
    user,
    isAuthenticated,
    signOut,
    signInWithLinkedIn: authServices.signInWithLinkedIn,
  };
};

import { useQuery } from "@tanstack/react-query";
import { getAuthToken, removeAuthToken, getAuthHeaders } from "../lib/auth";

export function useAuth() {
  const token = getAuthToken();

  const { data: user, isLoading, error } = useQuery({
    queryKey: ["/api/auth/me"],
    enabled: !!token,
    retry: false,
    queryFn: async () => {
      if (!token) return null;
      
      const response = await fetch("/api/auth/me", {
        headers: getAuthHeaders(),
      });
      
      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          removeAuthToken();
          return null;
        }
        throw new Error("Failed to fetch user data");
      }
      
      return response.json();
    },
  });

  return {
    user,
    isLoading: isLoading && !!token,
    isAuthenticated: !!user && !!token,
    error,
  };
}

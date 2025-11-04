import apiClient from "@/Api";
import { User } from "@/types/User";



export interface AuthResponse {
  success: boolean;
  user: User;
}

export const authServices = {

  signInWithLinkedIn: async (): Promise<void> => {
    try {
      // Redirect to backend LinkedIn OAuth endpoint
      window.location.href = `${apiClient.defaults.baseURL}/auth/linkedin`;
    } catch (err) {
      console.error("LinkedIn login error:", err);
      throw err;
    }
  },

  // Verify token 
  verifyToken: async (): Promise<AuthResponse> => {
    try {
      const response = await apiClient.get("/auth/verify");
      return response.data;
    } catch (error) {
      console.error("Token verification error:", error);
      throw error;
    }
  },

  // Store token in localStorage
  setToken: (token: string): void => {
    localStorage.setItem("token", token);
  },

  setUser: (user:User):void =>{
    localStorage.setItem("user",JSON.stringify(user));
  },

 getUser: (): User | null => {
    const userData = localStorage.getItem("user");
    return userData ? JSON.parse(userData) : null;
  },

  // Get token from localStorage
  getToken: (): string | null => {
    return localStorage.getItem("token");
  },

  // Remove token from localStorage
  removeToken: (): void => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  // Check if user is authenticated
  isAuthenticated: (): boolean => {
    const token = localStorage.getItem("token");
    return !!token;
  },
};
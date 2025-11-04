import apiClient from "@/Api";
import { Category } from "@/types/Category";
import { Thread } from "@/types/Thread";

export const threadServices = {
    // Fetch trending threads (latest active)
    getTrending: async (): Promise<Thread[]> => {
      const response = await apiClient.get("/threads/trending");
      return response.data;
    },
  
    // Search threads by title
    searchThreads: async (query: string): Promise<Thread[]> => {
      const response = await apiClient.get(`/threads/search?query=${query}`);
      return response.data;
    },

    getHomeData: async(): Promise<{threads: Thread[]; categories: Category[]}> =>{
      const response = await apiClient.get("/threads/home");
      return response.data;
    },

    getCategoryWithThreads: async (
      slug: string
    ): Promise<{ category: Category; threads: Thread[] }> => {
      const response = await apiClient.get(`/threads/category/${slug}`);
      return response.data;
    },
  };

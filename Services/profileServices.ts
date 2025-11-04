import apiClient from "@/Api";

export const profileServices = {

  getProfile: async () => {
    const response = await apiClient.get("/profile");
    const data = response.data;

    // Add a timestamp to the image URL to prevent browser caching
    if (data?.user?.avatarUrl) {
      data.user.avatarUrl = `${data.user.avatarUrl}?t=${Date.now()}`;
    }

    return data;
  },

  updateProfile: async (data: {
    fullName?: string;
    jobTitle?: string;
    company?: string;
    linkedinUrl?: string;
    bio?: string;
  }) => {
    const response = await apiClient.put("/profile", data);
    return response.data;
  },

  uploadProfileImage: async(file:File) =>{
    const formData = new FormData();
    formData.append("avatar",file);

    const response = await apiClient.put("/profile/avatar", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  }


};

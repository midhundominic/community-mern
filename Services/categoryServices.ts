import apiClient from "@/Api";

export const getAllCategories = async() =>{
    try{
        const response = await apiClient.get("/categories");
        return response.data;
    }catch(error){
        console.error("Error Fetching Categories",error);
    }
}
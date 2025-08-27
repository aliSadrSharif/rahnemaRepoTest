import type { GetPostsResponse } from "@/Types/Profile";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/stores/authStore";
import { API_URL } from "@/config/API_Url";

export const useGetUserPosts = () => {
  const accessToken = useAuthStore((state) => state.accessToken);
  return useQuery<GetPostsResponse, Error>({
    queryKey: ["getProfilePosts"],
    queryFn: async () => {
      const response = await fetch(`${API_URL}/`, {
        //////get posts end point
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
      });
      return await response.json();
    },
  });
};

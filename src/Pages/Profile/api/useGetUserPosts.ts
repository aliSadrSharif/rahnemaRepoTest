import type { GetPostsResponse } from "@/Types/Profile";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/Stores/authStore";
import { API_URL } from "@/Config/Api_url";

export const useGetUserPosts = () => {
  const accessToken = useAuthStore((state) => state.accessToken);
  return useQuery<GetPostsResponse, Error>({
    queryKey: ["getProfilePosts"],
    queryFn: async () => {
      const response = await fetch(`${API_URL}/getposts`, {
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

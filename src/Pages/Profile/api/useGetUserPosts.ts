import type { GetPostsResponse } from "@/Types/Profile";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/Stores/AuthStore";
import { API_URL } from "@/Config/Api_url";

export const useGetUserPosts = () => {
  const accessToken = useAuthStore((state) => state.accessToken);
  return useQuery<GetPostsResponse, Error>({
    queryKey: ["getUserPosts"],
    queryFn: async () => {
      const response = await fetch(`${API_URL}/getposts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
      });
      return await response.json();
    },
  });
};

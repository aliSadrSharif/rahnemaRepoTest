import { API_URL } from "@/Config/Api_url";
import { useAuthStore } from "@/Stores/authStore";
import type { APIResponse } from "@/Types/Login";
import type { NewPostRequest, NewPostResponse } from "@/Types/Post";
import { useMutation } from "@tanstack/react-query";

export const useNewPost = () => {
  const accessToken = useAuthStore((state) => state.accessToken);

  return useMutation<APIResponse<NewPostResponse>, Error, NewPostRequest>({
    mutationKey: ["newPost"],
    mutationFn: async (data) => {
      const res = await fetch(`${API_URL}/createPost`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        method: "POST",
        body: JSON.stringify(data),
        credentials: "include",
      });

      if (!res.ok) {
        throw new Error("Posting New Post failed");
      }

      const result = await res.json();
      return result;
    },
  });
};

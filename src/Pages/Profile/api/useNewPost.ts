import { API_URL } from "@/Config/Api_url";
import { useAuthStore } from "@/Stores/AuthStore";
import { useNewPostCaption, useNewPostPhotos } from "@/Stores/NewPostStore";
import type { APIResponse } from "@/Types/Login";
import type { NewPostRequest, NewPostResponse } from "@/Types/Post";
import { useMutation } from "@tanstack/react-query";

export const useNewPost = () => {
  const accessToken = useAuthStore((state) => state.accessToken);
  const { resetImages } = useNewPostPhotos();
  const { resetCaption } = useNewPostCaption();
  return useMutation<APIResponse<NewPostResponse>, Error, NewPostRequest>({
    mutationKey: ["createNewPost"],
    mutationFn: async ({ postImages, caption }) => {
      const formData = new FormData();

      postImages.forEach((file) => {
        formData.append("postImages", file);
      });

      if (caption) {
        formData.append("caption", caption);
      }

      const res = await fetch(`${API_URL}/createPost`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        body: formData,
        credentials: "include",
      });

      if (!res.ok) {
        throw new Error("Posting New Post failed");
      }
      return res.json();
    },
  });
};

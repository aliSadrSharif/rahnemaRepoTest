import { myAxios } from "@/Lib/myAxios";
import type { GetPostResponse } from "@/Types/Post";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useLikePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (postId: string) => {
      await myAxios.post(`/like`, { postId: `${postId}` });
    },

    onMutate: async (postId: string) => {
      await queryClient.cancelQueries({ queryKey: ["post", postId] });

      const previousPost = queryClient.getQueryData<{ data: GetPostResponse }>([
        "post",
        postId,
      ]);

      queryClient.setQueryData(["post", postId], (old: any) => {
        if (!old || !old.data) return old;

        const alreadyLiked = old.data.isLiked;
        return {
          ...old,
          data: {
            ...old.data,
            likeCount: alreadyLiked
              ? Math.max(0, old.data.likeCount - 1)
              : old.data.likeCount + 1,
            isLiked: !alreadyLiked,
          },
        };
      });
      return { previousPost };
    },

    onError: (_error, postId, context) => {
      if (context?.previousPost) {
        queryClient.setQueryData(["post", postId], context.previousPost);
      }
    },

    onSettled: () => {},
  });
};

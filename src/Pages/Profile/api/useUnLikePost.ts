import { useMutation, useQueryClient } from "@tanstack/react-query";
import { myAxios } from "../../../Lib/myAxios";

const useUnLikePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (postId: string) => {
      await myAxios.post(`/dislike`, { postId: `${postId}` });
    },

    onMutate: async (postId: string) => {
      await queryClient.cancelQueries({ queryKey: ["post", postId] });

      const previousPost = queryClient.getQueryData(["post", postId]);

      queryClient.setQueryData(["post", postId], (old: any) => ({
        ...old,
        data: {
          ...old.data,
          likeCount: old.data.likeCount - 1,
          isLiked: false,
        },
      }));

      return { previousPost };
    },

    onError: (_error, postId, context) => {
      if (context?.previousPost) {
        queryClient.setQueryData(["post", postId], context.previousPost);
      }
    },

    onSettled: (postId) => {
      queryClient.invalidateQueries({ queryKey: ["post", postId] });
    },
  });
};

export default useUnLikePost;

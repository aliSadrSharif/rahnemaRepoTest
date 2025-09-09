import { myAxios } from "@/Lib/myAxios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useUnBookmark = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (postId: string) => {
      await myAxios.post("/removeBookmark", { postId: `${postId}` });
    },
    onMutate: async (postId) => {
      await queryClient.cancelQueries({ queryKey: ["post", postId] });
      const previousPost = queryClient.getQueryData(["post", postId]);
      queryClient.setQueryData(["post", postId], (old: any) => ({
        ...old,
        data: {
          ...old.data,
          bookmarkedCount: old.data.bookmarkedCount - 1,
          isBookmarked: false,
        },
      }));
      return { previousPost };
    },
    onError: (_error, postId, context) => {
      if (context?.previousPost)
        queryClient.setQueryData(["post", postId], context.previousPost);
    },
    onSettled: (postId) => {
      queryClient.invalidateQueries({ queryKey: ["post", postId] });
    },
  });
};

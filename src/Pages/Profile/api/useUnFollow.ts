import { myAxios } from "@/Lib/myAxios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useUnfollow = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (targetUsername: string) => {
      await myAxios.post("/unfollow", {
        targetUser: targetUsername,
        accessToken: localStorage.getItem("accessToken"),
      });
    },
    onMutate: async (targetUsername: string) => {
      await queryClient.cancelQueries({
        queryKey: ["unfollow", targetUsername],
      });

      const previousPost = queryClient.getQueryData([
        "unfollow",
        targetUsername,
      ]);

      queryClient.setQueryData(["unfollow", targetUsername], (old: any) => {
        if (!old || !old.data) return old; // prevent mutation if structure is missing

        return {
          ...old,
          data: {
            ...old.data,
            isFollowed: false,
          },
        };
      });

      return { previousPost };
    },
    onError: (_error, targetUsername, context) => {
      if (context?.previousPost) {
        queryClient.setQueryData(
          ["unfollow", targetUsername],
          context.previousPost
        );
      }
    },
    onSettled: (targetUsername) => {
      queryClient.invalidateQueries({ queryKey: ["unfollow", targetUsername] });
    },
  });
};

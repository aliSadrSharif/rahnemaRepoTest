import { myAxios } from "@/Lib/myAxios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useFollow = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (targetUsername: string) => {
      await myAxios.post("/follow", {
        targetUser: targetUsername,
        accessToken: localStorage.getItem("accessToken"),
      });
    },
    onMutate: async (targetUsername: string) => {
      await queryClient.cancelQueries({ queryKey: ["follow", targetUsername] });

      const previousPost = queryClient.getQueryData(["follow", targetUsername]);

      queryClient.setQueryData(["follow", targetUsername], (old: any) => {
        if (!old || !old.data) return old; // prevent mutation if structure is missing

        return {
          ...old,
          data: {
            ...old.data,
            isFollowed: true,
          },
        };
      });

      return { previousPost };
    },

    onError: (_error, targetUsername, context) => {
      if (context?.previousPost) {
        queryClient.setQueryData(
          ["follow", targetUsername],
          context.previousPost
        );
      }
    },
    onSettled: (targetUsername) => {
      queryClient.invalidateQueries({ queryKey: ["follow", targetUsername] });
    },
  });
};

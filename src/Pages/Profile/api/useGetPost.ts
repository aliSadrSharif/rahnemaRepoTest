import { myAxios } from "@/Lib/myAxios";
import type { APIResponse } from "@/Types/Login";
import type { GetPostResponse } from "@/Types/Post";
import { useQuery } from "@tanstack/react-query";
export const useGetPost = (postId: string) => {
  return useQuery<APIResponse<GetPostResponse>>({
    queryKey: ["GetPost"],
    queryFn: async () => {
      const res = await myAxios.post("/getPost", postId);
      return res.data;
    },
  });
};

import type { GetPostsResponse } from "@/Types/Profile";
import { useQuery } from "@tanstack/react-query";
import { myAxios } from "../../../Lib/myAxios";
import type { APIResponse } from "@/Types/Login";

export const useGetUserPosts = () => {
  return useQuery<APIResponse<GetPostsResponse>, Error>({
    queryKey: ["getUserPosts"],
    queryFn: async () => {
      const res = await myAxios.post<APIResponse<GetPostsResponse>>(
        `/getposts`
      );
      return res.data;
    },
  });
};

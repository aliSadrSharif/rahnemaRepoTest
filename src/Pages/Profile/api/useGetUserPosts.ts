import type { GetPostsResponse } from "@/Types/Profile";
import { useQuery } from "@tanstack/react-query";
import { myAxios } from "../../../Lib/myAxios";
import type { APIResponse } from "@/Types/Login";
import { useParams } from "react-router-dom";

export const useGetUserPosts = () => {
  const { usernameId } = useParams();
  return useQuery<APIResponse<GetPostsResponse>, Error>({
    queryKey: ["getUserPosts"],
    queryFn: async () => {
      const res = await myAxios.post<APIResponse<GetPostsResponse>>(
        `/getposts`,
        { requestedUsername: usernameId }
      );
      return res.data;
    },
  });
};

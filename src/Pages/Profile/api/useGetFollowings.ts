import { myAxios } from "@/Lib/myAxios";
import type { APIResponse } from "@/Types/Login";
import type { Users } from "@/Types/Profile";
import { useQuery } from "@tanstack/react-query";

export const useGetFollowings = (username: string) => {
  return useQuery<APIResponse<Users>>({
    queryKey: ["GetFollowings", username],
    queryFn: async () => {
      const res = await myAxios.get(`/getFollowers/${username}`);
      return res.data;
    },
  });
};

import { useQuery } from "@tanstack/react-query";
import type { ProfileInfo } from "@/Types/Profile";
import type { APIResponse } from "@/Types/Login";
import { myAxios } from "../../../Lib/myAxios";

export const useGetUserInfo = () => {
  return useQuery<APIResponse<ProfileInfo>>({
    queryKey: ["getUserInfo"],
    queryFn: async () => {
      const res = await myAxios.get<APIResponse<ProfileInfo>>(
        "/profile/getInfo"
      );
      return res.data;
    },
  });
};

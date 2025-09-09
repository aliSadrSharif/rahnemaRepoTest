import { useQuery } from "@tanstack/react-query";
import type { ProfileInfo } from "@/Types/Profile";
import type { APIResponse } from "@/Types/Login";
import { myAxios } from "../../../Lib/myAxios";
import { useParams } from "react-router-dom";

export const useGetUserInfo = () => {
  const { usernameId } = useParams();
  return useQuery<APIResponse<ProfileInfo>>({
    queryKey: ["getUserInfo"],
    queryFn: async () => {
      const res = usernameId
        ? await myAxios.get<APIResponse<ProfileInfo>>(
            `/getProfileInfo/${usernameId}`
          )
        : await myAxios.post<APIResponse<ProfileInfo>>(`/getMyProfile`);
      return res.data;
    },
    // refetchOnMount: true,
    // refetchOnWindowFocus: true,
    // refetchOnReconnect: true,
  });
};

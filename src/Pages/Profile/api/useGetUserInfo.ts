import type { ProfileInfo } from "@/Types/Profile";
import { useQuery } from "@tanstack/react-query";
import type { APIResponse } from "@/Types/Login";
import { useAuthStore } from "@/Stores/authStore";
import { API_URL } from "@/Config/Api_url";
export const useGetUserInfo = () => {
  const accessToken = useAuthStore((state) => state.accessToken);
  return useQuery<APIResponse<ProfileInfo>>({
    queryKey: ["getProfileInfo"],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/profile/getInfo`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
      });
      if (!res.ok) {
        throw new Error("Getting Profile Info Failed");
      }
      const profileInfo: APIResponse<ProfileInfo> = await res.json();
      return profileInfo;
    },
  });
};

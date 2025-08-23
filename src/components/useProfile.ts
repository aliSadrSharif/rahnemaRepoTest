import { useQuery } from "@tanstack/react-query";

import type { AccessToken } from "@/Types/Authentication";

interface ProfileInfo {
  profilePhotoUrl?: string;
  username: string;
  firstName?: string;
  lastName?: string;
  userBio?: string;
}

const API = "http://localhost:3000"; // should move to env

export const useProfile = (accessToken: AccessToken) => {
  console.log(JSON.stringify(accessToken));
  return useQuery<ProfileInfo>({
    queryKey: ["GetProfileInfo", accessToken],
    queryFn: async () => {
      const response = await fetch(`${API}/profile/getinfo`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(accessToken),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch profile info");
      }

      return await response.json();
    },
    retry: false,
  });
};

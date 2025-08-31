import type { EditProfileRequest, EditProfileResponse } from "@/Types/Profile";
import { useMutation } from "@tanstack/react-query";
import { API_URL } from "@/Config/Api_url";
import type { APIResponse } from "@/Types/Login";
import { queryClient } from "@/App";
export const useEditProfile = () => {
  const accessToken = localStorage.getItem('accessToken')

  return useMutation<
    APIResponse<EditProfileResponse>,
    Error,
    EditProfileRequest
  >({
    mutationKey: ["editUserInfo"],
    mutationFn: async (data) => {
      const res = await fetch(`${API_URL}/Profile/editProfile`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        method: "POST",
        body: JSON.stringify(data),
        credentials: "include",
      });

      if (!res.ok) {
        throw new Error("Editing profile failed");
      }

      const result = await res.json();
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getUserInfo"] });
    },
  });
};

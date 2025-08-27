import type { EditProfileRequest, EditProfileResponse } from "@/Types/Profile";
import { useMutation } from "@tanstack/react-query";
import { API_URL } from "@/config/API_Url";
import { useAuthStore } from "@/stores/authStore";
import type { APIResponse } from "@/Types/Login";
export const useEditProfile = () => {
  const accessToken = useAuthStore((state) => state.accessToken);

  return useMutation<
    APIResponse<EditProfileResponse>,
    Error,
    EditProfileRequest
  >({
    mutationKey: ["editProfile"],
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
  });
};

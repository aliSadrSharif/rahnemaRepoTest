import type { EditProfileRequest, EditProfileResponse } from "@/Types/Profile";
import { useMutation } from "@tanstack/react-query";
import type { APIResponse } from "@/Types/Login";
import { queryClient } from "@/App";
import { myAxios } from "@/Lib/myAxios";

export const useEditProfile = () => {
  return useMutation<
    APIResponse<EditProfileResponse>,
    Error,
    EditProfileRequest
  >({
    mutationKey: ["editUserInfo"],
    mutationFn: async (data) => {
      const res = await myAxios.post(`/Profile/editProfile`, {
        data,
      });

      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getUserInfo"] });
    },
  });
};

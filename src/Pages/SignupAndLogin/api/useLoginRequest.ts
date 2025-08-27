import { API_URL } from "@/config/API_Url";
import type { APIResponse, LoginInputs, LoginResponse } from "@/Types/Login";
import { useMutation } from "@tanstack/react-query";

export const useLoginApi = () =>
  useMutation<APIResponse<LoginResponse>, Error, LoginInputs>({
    mutationKey: ["loginMutate"],
    mutationFn: async (data: LoginInputs) => {
      console.log(JSON.stringify(data));
      const res = await fetch(`${API_URL}/login`, {
        headers: { "Content-Type": "application/json" },
        method: "POST",
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) {
        throw new Error("Login Failed");
      }
      const loginResponse = await res.json();
      return loginResponse;
    },
  });

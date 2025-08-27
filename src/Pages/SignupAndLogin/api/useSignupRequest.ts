import type { SignupInputs } from "@/Types/Signup";
import { useMutation } from "@tanstack/react-query";
import type { SignupResponse } from "@/Types/Signup";
import { API_URL } from "@/config/API_Url";
export const useSignupRequest = () =>
  useMutation<SignupResponse, Error, SignupInputs>({
    mutationKey: ["loginMutate"],
    mutationFn: async (data: SignupInputs) => {
      console.log(JSON.stringify(data));
      const res = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });

      if (!res.ok) {
        throw new Error("Registration Failed");
      } else {
        return res.json();
      }
    },
  });

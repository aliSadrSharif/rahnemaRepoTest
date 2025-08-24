// useProtectedMutation.ts
import { useMutation } from "@tanstack/react-query";
import { useAuthenticatedFetch } from "./fetchWithAuth";
import type { AccessToken } from "./Types/Authentication";
import type { LoginResponse } from "./Types/Login";

export interface UseProtectedMutationOptions {
  url: string;
  method: "POST" | "PUT" | "DELETE";
  onError?: (error: any) => void;
  onSuccess?: (response: LoginResponse) => void;
}

export const useProtectedMutation = ({
  url,
  method = "POST",
}: UseProtectedMutationOptions) => {
  const fetchWithAuth = useAuthenticatedFetch();

  return useMutation({
    mutationFn: async (body: any) => {
      const res = await fetchWithAuth(url, {
        method: method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (!res.ok) throw new Error("Mutation failed");
      return res.json();
    },
  });
};

import { useQuery } from "@tanstack/react-query";
import { useAuthenticatedFetch } from "./fetchWithAuth";

interface QueryOptions<BodyType> {
  key: (string | BodyType)[];
  url: string;
  method?: "GET" | "POST" | "PUT";
  body?: BodyType;
}

export function useProtectedQuery<DataType, BodyType = undefined>({
  key,
  url,
  method = "GET",
  body,
}: QueryOptions<BodyType>) {
  const fetchWithAuth = useAuthenticatedFetch();

  return useQuery<DataType>({
    queryKey: [...key, body],
    queryFn: async () => {
      const res = await fetchWithAuth(url, {
        method,
        headers: body ? { "Content-Type": "application/json" } : {},
        body: body ? JSON.stringify(body) : undefined,
      });

      if (!res.ok) {
        throw new Error(`Failed to ${method} ${url}`);
      }
      return (await res.json()) as DataType;
    },
    retry: false,
  });
}

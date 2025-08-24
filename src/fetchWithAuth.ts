type Methods = "GET" | "POST" | "PUT" | "DELETE";
import { useToken } from "./TokenContext";
export const useAuthenticatedFetch = () => {
  const { accessToken, setAccessToken } = useToken()!;

  const fetchWithAuth = async (
    url: string,
    options: {
      method?: Methods;
      headers?: Record<string, string>;
      body?: string;
    } = {}
  ) => {
    const { method = "GET", headers = {}, body } = options;
    const res = await fetch(url, {
      method,
      credentials: "include",
      headers: {
        ...headers,
        Authorization: `Bearer ${accessToken}`,
      },
      body,
    });

    if (res.status === 401) {
      // Try refreshing the token
      const refreshRes = await fetch("/api/refresh", {
        method: "POST",
        credentials: "include",
      });
      if (refreshRes.ok) {
        const data = await refreshRes.json();
        setAccessToken(data.accessToken);
        // Retry original request with new token
        return fetch(url, {
          ...options,
          credentials: "include",
          headers: {
            ...(options.headers || {}),
            Authorization: `Bearer ${data.accessToken}`,
          },
        });
      } else {
        throw new Error("Session expired. Please log in again.");
      }
    }

    return res;
  };

  return fetchWithAuth;
};

import { myAxios } from "@/Lib/myAxios";
import type { GetBookmarksResponse } from "@/Types/Bookmarks";
import type { APIResponse } from "@/Types/Login";
import { useInfiniteQuery } from "@tanstack/react-query";

export const useGetBookmarks = () => {
  return useInfiniteQuery<APIResponse<GetBookmarksResponse>, Error>({
    queryKey: ["GetBookmarks"],
    queryFn: async () => {
      return myAxios.get("/getbookmarks");
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.data?.nextPage,
  });
};

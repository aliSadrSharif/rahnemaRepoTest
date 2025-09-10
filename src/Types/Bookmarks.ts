export interface GetBookmarksResponse {
  bookmarksPosts: postPreview[];
  currentPage: number;
  nextPage: number | null;
}
interface postPreview {
  postId: string;
  postPhoto: string;
}

export interface NewPostRequest {
  postImages: File[];
  caption?: string;
}
export interface NewPostResponse {
  status: string;
  message: string;
  data: {};
}

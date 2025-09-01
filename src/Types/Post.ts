export interface NewPostRequest {
  postImages: File[];
  caption?: string;
  mention?: string;
}
export interface NewPostResponse {
  status: string;
  message: string;
  data: {};
}

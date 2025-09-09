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

export interface GetPostResponse {
  postId: string;
  postPhotos: string[];
  ownerProfilePhoto?: string;
  ownerUsername: string;
  created_at: Date;
  caption?: string;
  mentionedUsers?: string[];
  likeCount: number;
  bookmarkedCount: number;
  isOwner: boolean;
  isLiked: boolean;
  isBookmarked: boolean;
}

export interface EditPostRequest {
  postId: string;
  urls?: string[];
  images: File[];
  caption: string;
  mentionedUsers: string;
}
export interface EditPostResponse {
  data: {};
}

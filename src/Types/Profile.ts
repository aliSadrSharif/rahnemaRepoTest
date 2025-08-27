export interface ProfileInfo {
  profilePhotoUrl?: string; // Not sure
  username: string;
  firstName?: string;
  lastName?: string;
  userBio?: string;
}

export interface GetProfileInfoResponse {
  profilePhotoUrl?: string;
  username: string;
  firstName?: string;
  lastName?: string;
  userBio?: string;
}

export interface EditProfileRequest {
  profilePhotoUrl?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  password?: string;
  isPrivate?: boolean;
  userBio?: string;
}

export interface EditProfileResponse {
  status: string;
  message: string;
  data: {};
}

export interface Post {
  postImages: File[];
  caption?: string;
}
export interface GetPostsResponse {
  status: string;
  message: string;
  data: {
    posts: Post[];
  };
}

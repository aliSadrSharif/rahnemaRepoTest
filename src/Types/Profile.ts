export interface ProfileInfo {
  profilePhoto?: string; // Not sure
  username: string;
  firstName?: string;
  lastName?: string;
  userBio?: string;
}

export interface GetProfileInfoResponse {
  profilePhoto?: string;
  username: string;
  firstName?: string;
  lastName?: string;
  userBio?: string;
}

export interface EditProfileRequest {
  profilePhoto?: string;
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
export interface IProgressBar {
  stage: Stages;
}
export type Stages = 1 | 2 | 3;

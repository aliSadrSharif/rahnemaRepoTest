export interface ProfileInfo {
  profilePhoto?: string; // Not sure
  username: string;
  email?: string;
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

export interface GetPost {
  photoLink: string;
  caption?: string;
}
export interface GetPostsResponse {
  status: string;
  message: string;
  data: {
    posts: GetPost[];
  };
}
export interface IProgressBar {
  stage: Stages;
}
export type Stages = 1 | 2 | 3;

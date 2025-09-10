import UserInfo from "@/components/Profile/UserInfo";
import UserPosts from "@/components/Profile/UserPosts";
import profilePhoto from "@/assets/Images/profileAvatar.svg";
import ProfileLayout from "@/Layout/Profile/ProfileLayout";
import { useGetUserInfo } from "@/Pages/Profile/api/useGetUserInfo";

function UserProfile() {
  const {
    data: userInfo,
    isError: ErrorInfo,
    isSuccess: SuccessInfo,
  } = useGetUserInfo();

  const profile = userInfo?.data ?? {
    profilePhoto: profilePhoto,
    username: "userId",
    firstName: "ali",
    lastName: "sadr",
    userBio: " Hello i'm using CollegeGram",
    followersCount: "0",
    followingCount: "0",
    postCount: "0",
    isFollowed: "notFollowed",
  };

  return (
    <ProfileLayout>
      <UserInfo
        profilePhoto={profile.profilePhoto}
        username={profile.username}
        firstName={profile.firstName}
        lastName={profile.lastName}
        userBio={profile.userBio}
        followersCount={profile.followersCount}
        followingCount={profile.followingCount}
        postCount={profile.postCount}
        isFollowed={profile.isFollowed}
        isOwner={true}
      />
      <div className="border-b border-[#A5A5A5] my-7"></div>
      <UserPosts />
    </ProfileLayout>
  );
}

export default UserProfile;

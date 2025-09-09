import UserInfo from "@/components/Profile/UserInfo";
import UserPosts from "@/components/Profile/UserPosts";
import profilePhoto from "../../assets/Images/profileAvatar.svg";
import { useGetUserInfo } from "../../Pages/Profile/api/useGetUserInfo";
import ProfileLayout from "@/Layout/Profile/ProfileLayout";

function OthersProfile() {
  const {
    data: userInfo,
    isError: ErrorInfo,
    isSuccess: SuccessInfo,
  } = useGetUserInfo();

  if (SuccessInfo) {
    console.log("Fetching Profile Info Successful", userInfo);
  }
  if (ErrorInfo) {
    console.log("Fetching profile Info failed");
  }

  const profile = userInfo?.data ?? {
    profilePhoto: profilePhoto,
    username: "userId",
    firstName: "my",
    lastName: "friend",
    userBio: " Hello i'm using CollegeGram",
    followersCount: "0",
    followingCount: "0",
    postCount: "0",
    isFollowed: "notFollowed",
  };

  return (
    <ProfileLayout>
      <div>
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
          isOwner={false}
        />
      </div>

      <div className="border-b border-[#A5A5A5] my-7"></div>
      <UserPosts />
    </ProfileLayout>
  );
}

export default OthersProfile;

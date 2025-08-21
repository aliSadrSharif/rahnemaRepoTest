import ProfileHeader from "./ProfileHeader";
import ProfileSidebar from "./ProfileSidebar";
import UserInfo from "./UserInfo";
import UserPosts from "./UserPosts";
import { useQuery } from "@tanstack/react-query";
import type { AccessToken } from "@/Types/Authentication";
import type { ProfileInfo } from "@/Types/Profile";

async function UserProfile() {
  const accessToken = "1234";

  const profileFn = async (): Promise<ProfileInfo> => {
    const response = await fetch("https://localhost/profile", {
      method: "POST",
      body: JSON.stringify(accessToken),
    });
    return await response.json();
  };

  const useProfile = async (accessToken: AccessToken) => {
    return useQuery({
      queryKey: ["GetProfileInfo"],
      queryFn: profileFn,
    });
  };

  const { data, isError, isPending, isSuccess } = await useProfile(accessToken);

  if (!data) {
    console.error("Profile data is undefined");
    throw "Fetching profile data failed.";
  }

  const {
    profilePhotoUrl,
    username,
    firstName,
    lastName,
    userNickName,
    userBio,
  } = data;

  console.log(username, firstName, lastName);
  return (
    <div className="flex flex-col bg-[#F5F5F5]">
      <ProfileHeader />
      <div className="w-full h-screen py-4 px-8 flex sm:gap-18">
        <ProfileSidebar />
        <div className="flex flex-col gap-4 sm:grow">
          <span className="font-[Iran-Sans] text-xl font-bold h-8">
            صفحه من
          </span>
          <UserInfo
            profilePhotoUrl={profilePhotoUrl}
            username={username}
            firstName={firstName}
            lastName={lastName}
            userNickName={userNickName}
            userBio={userBio}
          />
          <div className="border-b border-[#A5A5A5]"></div>
          <UserPosts />
        </div>
      </div>
    </div>
  );
}

export default UserProfile;

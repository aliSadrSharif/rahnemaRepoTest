import ProfileHeader from "../../components/Profile/ProfileHeader";
import ProfileSidebar from "../../components/Profile/ProfileSidebar";
import UserInfo from "../../components/Profile/UserInfo";
import UserPosts from "../../components/Profile/UserPosts";
import { useQuery } from "@tanstack/react-query";
import type { ProfileInfo } from "../../Types/Profile";
import profilePhoto from "../../assets/Images/profileAvatar.svg";
import { useAuthStore } from "../../stores/authStore";
export const backEndUrl = "http://localhost:3000";
function UserProfile() {
  const accessToken = useAuthStore((state) => state.accessToken);

  const { data, isError, isPending, isSuccess } = useQuery({
    queryKey: ["getProfileData"],
    queryFn: async (): Promise<ProfileInfo> => {
      const response = await fetch(`${backEndUrl}/profile/getInfo`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
      });
      return await response.json();
    },
    enabled: !!accessToken,
  });
  if (isSuccess) {
    console.log("Fetching was Successful", data);
  }

  if (isError) {
    console.log("Fetching profile data failed");
  }

  const profile = data ?? {
    profilePhotoUrl: profilePhoto,
    username: "mahmz",
    firstName: "مهشید",
    lastName: "منزه",
    userBio: " Lover, not a fighter, spreading ✌️all over the 🌎",
  };

  return (
    <div className="flex flex-col bg-[#F5F5F5]">
      <ProfileHeader />
      <div className="w-full h-screen py-4 px-8 flex sm:gap-18">
        <ProfileSidebar />
        <div className="flex flex-col gap-4 sm:grow">
          <span className=" text-xl font-bold h-8">صفحه من</span>
          <UserInfo
            profilePhotoUrl={profile.profilePhotoUrl}
            username={profile.username}
            firstName={profile.firstName}
            lastName={profile.lastName}
            userBio={profile.userBio}
          />
          <div className="border-b border-[#A5A5A5]"></div>
          <UserPosts />
        </div>
      </div>
    </div>
  );
}

export default UserProfile;

import ProfileHeader from "../../components/Profile/ProfileHeader";
import ProfileSidebar from "../../components/Profile/ProfileSidebar";
import UserInfo from "../../components/Profile/UserInfo";
import UserPosts from "../../components/Profile/UserPosts";
import { useQuery } from "@tanstack/react-query";
import type { AccessToken } from "../../Types/Authentication";
import type { ProfileInfo } from "../../Types/Profile";
import profilePhoto from "../../assets/Images/profileAvatar.svg";
import { useState } from "react";
const API = "https://localhost"; //// move to env

function UserProfile() {
  const accessToken = "1234";
  const [error, setError] = useState("");

  // const useProfile = async (accessToken: AccessToken) => {
  //   return useQuery({
  //     queryKey: ["GetProfileInfo", ""],
  //     queryFn: async (accessToken): Promise<ProfileInfo> => {
  //       const response = await fetch(`${API}/profile`, {
  //         method: "POST",
  //         body: JSON.stringify(accessToken),
  //       });
  //       return await response.json();
  //     },
  //     retry: false,
  //   });
  // };

  // const { data, isError, isPending, isSuccess } = await useProfile(accessToken);

  // if (!data || data === undefined) {
  //
  //   setError("Fetching data failed");
  //   throw "failedddddddd";
  // }
  // const { profilePhotoUrl, username, firstName, lastName, userBio } = data;
  const { profilePhotoUrl, username, firstName, lastName, userBio } = {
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
            profilePhotoUrl={profilePhotoUrl ? profilePhotoUrl : profilePhoto}
            username={username ? username : "mahmz"}
            firstName={firstName ? firstName : "مهشید"}
            lastName={lastName ? lastName : "منزه"}
            userBio={
              userBio
                ? userBio
                : " Lover, not a fighter, spreading ✌️all over the 🌎"
            }
          />
          <div className="border-b border-[#A5A5A5]"></div>
          <UserPosts />
        </div>
      </div>
    </div>
  );
}

export default UserProfile;

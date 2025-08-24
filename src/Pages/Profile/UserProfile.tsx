import ProfileHeader from "../../components/Profile/ProfileHeader";
import ProfileSidebar from "../../components/Profile/ProfileSidebar";
import UserInfo from "../../components/Profile/UserInfo";
import UserPosts from "../../components/Profile/UserPosts";
import { useQuery } from "@tanstack/react-query";
import type { AccessToken } from "../../Types/Authentication";
import type { ProfileInfo } from "../../Types/Profile";
import profilePhoto from "../../assets/Images/profileAvatar.svg";
import { useState } from "react";
import { useProfile } from "./useProfile";

function UserProfile() {
  const accessToken =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjJmNzFhYWNkLTY0MTAtNDYwMy1hNmY1LTZiMjBkNDViYTI4NCIsInVzZXJuYW1lIjoidGVzdHRlc3QiLCJlbWFpbCI6InRlc3R0ZXN0QGdtYWlsLmNvbSIsImlhdCI6MTc1NTg5MjkyMywiZXhwIjoxNzU1ODk2NTIzfQ.LUQLbuBnKTNPqZjy3U2dCeLJUPd4JRzUfdq_C9AUx5A";

  const { data, isError, isPending, isSuccess } = useProfile(accessToken);
  if (isPending) return <p>لطفا منتظر بمانید ...</p>;
  if (isError || !data) {
    console.log("Error fetching profile");
  }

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
            profilePhotoUrl={data?.profilePhotoUrl ?? profilePhotoUrl}
            username={data?.username ?? username}
            firstName={data?.firstName ?? firstName}
            lastName={data?.lastName ?? lastName}
            userBio={data?.userBio ?? userBio}
          />
          <div className="border-b border-[#A5A5A5]"></div>
          <UserPosts />
        </div>
      </div>
    </div>
  );
}

export default UserProfile;

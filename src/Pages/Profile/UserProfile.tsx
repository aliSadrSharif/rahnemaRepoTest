import ProfileSidebar from "@/components/Profile/ProfileSidebar";
import RahLogo from "@/assets/Images/rahLogo.svg";
import UserInfo from "@/components/Profile/UserInfo";
import UserPosts from "@/components/Profile/UserPosts";
import { useQuery } from "@tanstack/react-query";
import type { AccessToken } from "@/Types/Authentication";
import type { ProfileInfo } from "@/Types/Profile";
import profilePhoto from "@/assets/Images/profileAvatar.svg";
import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CirclePlus, Menu } from "lucide-react";
const API = "https://localhost"; //// move to env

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
    <Card className="h-screen">
      <CardHeader className="h-1/12 flex justify-between items-center border-b-2 border-[#A5A5A5] sm:border-none pb-4">
        <Button className="rounded-full shrink-0 basis-xs min-w-[20%] h-full hidden sm:flex">
          <CirclePlus />
          ایجاد پست جدید
        </Button>
        <img src={RahLogo} className="w-20 h-auto rounded-3xl" />

        <Menu className="sm:hidden" />
      </CardHeader>
      <CardContent className="flex sm:flex-row flex-col justify-between h-full gap-4">
        <div className=" basis-xs min-w-[20%] border h-full bg-[#FFFFFF] border-[#A5A5A5] rounded-3xl hidden sm:flex sm:flex-col">
          <ProfileSidebar />
        </div>
        <div className="w-9/12 flex flex-col items mx-auto">
          <h1 className="mb-10 font-bold text-xl">صفحه من</h1>
          <UserInfo
            profilePhotoUrl={data?.profilePhotoUrl ?? profilePhotoUrl}
            username={data?.username ?? username}
            firstName={data?.firstName ?? firstName}
            lastName={data?.lastName ?? lastName}
            userBio={data?.userBio ?? userBio}
          />
          <div className="border-b border-[#A5A5A5] my-7"></div>
          <UserPosts />
        </div>
      </CardContent>
    </Card>
  );
}

export default UserProfile;

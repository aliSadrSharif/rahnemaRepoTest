import ProfileSidebar from "@/components/Profile/ProfileSidebar";
import RahLogo from "@/assets/Images/rahLogo.svg";
import UserInfo from "@/components/Profile/UserInfo";
import UserPosts from "@/components/Profile/UserPosts";
import profilePhoto from "../../assets/Images/profileAvatar.svg";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CirclePlus, Menu } from "lucide-react";
import { useGetUserInfo } from "./api/useGetUserInfo";
import { useGetUserPosts } from "./api/useGetUserPosts";

export const backEndUrl = "http://localhost:3000";

function UserProfile() {
  const {
    data: userInfo,
    isError: ErrorInfo,
    isSuccess: SuccessInfo,
  } = useGetUserInfo();

  const {
    data: userPosts,
    isError: ErrorPosts,
    isSuccess: SuccessPosts,
  } = useGetUserPosts();

  if (SuccessPosts) {
    console.log("Fetching Posts was Successful", userPosts);
  }
  if (ErrorPosts) {
    console.log("Fetching Posts failed");
  }

  if (SuccessInfo) {
    console.log("Fetching Profile Info Successful", userInfo);
  }
  if (ErrorInfo) {
    console.log("Fetching profile Info failed");
  }

  const profile = userInfo?.data ?? {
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
            profilePhotoUrl={profile.profilePhotoUrl}
            username={profile.username}
            firstName={profile.firstName}
            lastName={profile.lastName}
            userBio={profile.userBio}
          />
          <div className="border-b border-[#A5A5A5] my-7"></div>
          <UserPosts />
        </div>
      </CardContent>
    </Card>
  );
}

export default UserProfile;

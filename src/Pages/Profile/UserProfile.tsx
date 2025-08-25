import ProfileSidebar from "@/components/Profile/ProfileSidebar";
import RahLogo from "@/assets/Images/rahLogo.svg";
import UserInfo from "@/components/Profile/UserInfo";
import UserPosts from "@/components/Profile/UserPosts";
import { useQuery } from "@tanstack/react-query";
import type { GetPostsResponse, ProfileInfo } from "../../Types/Profile";
import profilePhoto from "../../assets/Images/profileAvatar.svg";
import { useAuthStore } from "../../stores/authStore";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CirclePlus, Menu } from "lucide-react";

export const backEndUrl = "http://localhost:3000";

function UserProfile() {
  const accessToken = useAuthStore((state) => state.accessToken);

  const {
    data: userInfo,
    isError: ErrorInfo,
    isSuccess: SuccessInfo,
  } = useQuery({
    queryKey: ["getProfileInfo"],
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

  const {
    data: userPosts,
    isError: ErrorPosts,
    isSuccess: SuccessPosts,
  } = useQuery({
    queryKey: ["getProfilePosts"],
    queryFn: async (): Promise<GetPostsResponse> => {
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

  if (SuccessPosts) {
    console.log("Fetching was Successful", userPosts);
  }
  if (ErrorPosts) {
    console.log("Fetching profile userInfo failed");
  }

  if (SuccessInfo) {
    console.log("Fetching was Successful", userInfo);
  }
  if (ErrorInfo) {
    console.log("Fetching profile userInfo failed");
  }

  const profile = userInfo ?? {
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

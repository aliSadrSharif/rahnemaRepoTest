import ModalNewPost from "@/components/Posts/ModalNewPost";
import ProfileSidebar from "@/components/Profile/ProfileSidebar";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import RahLogo from "@/assets/Images/rahLogo.svg";
import SearchAndExplore from "@/components/Profile/SearchAndExplore";
import ModalEditProfile from "@/components/Posts/ModalNewPost";
import { HamburgerMenu } from "@/components/Profile/HamburgerMenu";
import { Button } from "@/components/ui/button";

interface Props {
  children: React.ReactNode;
}

const handleLogOut = () => {
  localStorage.removeItem("accessToken");
  window.location.reload();
};

export default function ProfileLayout({ children }: Props) {
  return (
    <Card className="h-screen w-full">
      <CardHeader className="h-1/12 max-w-screen flex justify-between items-center border-b-2 border-[#A5A5A5] sm:border-none pb-4">
        <div className="basis-xs w-full h-full hidden sm:flex">
          <ModalNewPost />
        </div>
        <div className="basis-xs w-full h-full hidden sm:flex">
          <Button
            onClick={handleLogOut}
            className="fixed bottom-0 left-0 px-5 py-2 bg-primary rounded-3xl text-white"
          >
            خروج
          </Button>
        </div>
        <img src={RahLogo} className="w-20 h-auto rounded-3xl" />

        <HamburgerMenu />
      </CardHeader>
      <CardContent className="flex sm:flex-row flex-col justify-between h-11/12 gap-4 ">
        <div className=" basis-xs min-w-[20%] border h-full bg-[#FFFFFF] border-[#A5A5A5] rounded-3xl hidden sm:flex sm:flex-col">
          <div className="h-full">
            <ProfileSidebar />
          </div>
        </div>

        <div className="w-9/12 flex flex-col items mx-auto z-0">{children}</div>
      </CardContent>
      <CardFooter className="sm:hidden sticky w-full">
        <div className=" bottom-2 mx-auto flex h-full relative w-8/12">
          <div className="flex flex-row-reverse justify-between mx-auto w-full border border-[#A5A5A5] rounded-full shadow-2xl px-7">
            <SearchAndExplore />
          </div>
          <div className="w-15 h-15 rounded-full absolute bottom-6 left-[calc(50%-1.875rem)]">
            <ModalEditProfile />
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}

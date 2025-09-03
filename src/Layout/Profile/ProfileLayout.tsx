import ModalNewPost from "@/components/Posts/ModalNewPost";
import ProfileSidebar from "@/components/Profile/ProfileSidebar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import RahLogo from "@/assets/Images/rahLogo.svg";
import { Menu } from "lucide-react";

interface Props {
  children: React.ReactNode;
}

export default function ProfileLayout({ children }: Props) {
  return (
    <Card className="h-screen w-full">
      <CardHeader className="h-1/12 max-w-screen flex justify-between items-center border-b-2 border-[#A5A5A5] sm:border-none pb-4">
        <div className="basis-xs w-full h-full hidden sm:flex">
          <ModalNewPost />
        </div>
        <img src={RahLogo} className="w-20 h-auto rounded-3xl" />

        <Menu className="sm:hidden" />
      </CardHeader>
      <CardContent className="flex sm:flex-row flex-col justify-between h-11/12 gap-4 ">
        <div className=" basis-xs min-w-[20%] border h-full bg-[#FFFFFF] border-[#A5A5A5] rounded-3xl hidden sm:flex sm:flex-col">
          <div className="h-full">
            <ProfileSidebar />
          </div>
        </div>

        <div className="w-9/12 flex flex-col items mx-auto z-0">{children}</div>
      </CardContent>
    </Card>
  );
}

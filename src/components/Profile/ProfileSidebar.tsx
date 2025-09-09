import { useGetUserInfo } from "@/Pages/Profile/api/useGetUserInfo";
import Navbar from "./Navbar";
import SearchAndExplore from "./SearchAndExplore";

function ProfileSidebar() {
  const { data } = useGetUserInfo();
  const profile = data?.data;
  return (
    <div className="flex flex-col h-full p-5 gap-4  ">
      {profile?.profilePhoto && (
        <div className="flex items-center gap-4 px-8 py-4">
          <img
            src={profile.profilePhoto}
            alt={profile.username}
            className="w-1/4 aspect-square rounded-full object-cover border"
          />
          <span className="text-base/6">{data?.data?.username}</span>
        </div>
      )}
      <Navbar />
      <div className="border border-[#A5A5A5] w-full"></div>
      <SearchAndExplore />
    </div>
  );
}

export default ProfileSidebar;

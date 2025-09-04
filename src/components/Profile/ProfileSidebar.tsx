import { useGetUserInfo } from "@/Pages/Profile/api/useGetUserInfo";
import Navbar from "./Navbar";
import SearchAndExplore from "./SearchAndExplore";

function ProfileSidebar() {
  const { data } = useGetUserInfo();
  const profile = data?.data;
  return (
    <div className="flex flex-col h-full p-5 gap-4 ">
      {profile?.profilePhoto && (
        <div className="flex justify-center">
          <img
            src={profile.profilePhoto}
            alt={profile.username}
            className="w-20 h-20 rounded-full object-cover border"
          />
        </div>
      )}
      <Navbar />
      <div className="border border-[#A5A5A5] w-full"></div>
      <SearchAndExplore />
    </div>
  );
}

export default ProfileSidebar;

import ProfilePhoto from "@/assets/Images/profileAvatar.svg";
import type { ProfileInfo } from "@/Types/Profile";

function UserInfoDetail({
  profilePhoto,
  username,
  firstName,
  lastName,
  userBio,
}: ProfileInfo) {
  return (
    <div className="flex items-center gap-6">
      <img src={profilePhoto} className="w-3/12 h-auto rounded-3xl" />
      <div className="flex flex-col w-11/12 gap-3 ">
        <div className="flex  items-center gap-1 pt-3 sm:p-0">
          <div className=" font-bold text-xl flex gap-1">
            <span>{firstName}</span> <span>{lastName}</span>
          </div>
          <div className="py-2 mr-2 font-[Montserrat] text-sm font-normal">
            {username}@
          </div>
        </div>
        <div className="font-normal text-sm text-[#A5A5A5] text-center">
          {userBio}
        </div>
      </div>
    </div>
  );
}

export default UserInfoDetail;

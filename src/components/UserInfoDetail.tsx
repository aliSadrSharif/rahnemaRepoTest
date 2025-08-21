import ProfilePhoto from "../assets/Images/profileAvatar.svg";
import type { ProfileInfo } from "../Types/Profile";
// where should nickname go ?
function UserInfoDetail({
  profilePhotoUrl,
  username,
  firstName,
  lastName,
  userNickName,
  userBio,
}: ProfileInfo) {
  return (
    <div className="flex gap-4 ">
      <img src={profilePhotoUrl} className="w-14 h-14 rounded-3xl" />
      <div className="flex flex-col gap-4 sm:gap-0 ">
        <div className="flex items-center gap-2 pt-3 sm:p-0">
          <span className="font-[Iran-Sans] font-bold text-xl">
            {firstName?.concat(lastName ? lastName : "")}
          </span>
          <span className="py-2 font-[Montserrat] text-sm font-normal">
            {username}
          </span>
        </div>
        <div className="flex justify-center">
          <span className="font-[Iran-Sans] font-normal text-sm text-[#A5A5A5] text-center">
            {userBio}
          </span>
        </div>
      </div>
    </div>
  );
}

export default UserInfoDetail;

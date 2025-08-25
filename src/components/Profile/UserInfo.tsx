import type { ProfileInfo } from "@/Types/Profile";
import UserInfoDetail from "./UserInfoDetail";
import { ModalEditProfile } from "./ModalEditProfile";
function UserInfo({
  profilePhotoUrl,
  username,
  firstName,
  lastName,
  userBio,
}: ProfileInfo) {
  return (
    <div className="flex items-center gap-4 sm:flex-row sm:justify-between flex-col">
      <UserInfoDetail
        profilePhotoUrl={profilePhotoUrl}
        username={username}
        firstName={firstName}
        lastName={lastName}
        userBio={userBio}
      />
      <div className="max-sm:w-full">
        <ModalEditProfile />
      </div>
    </div>
  );
}

export default UserInfo;

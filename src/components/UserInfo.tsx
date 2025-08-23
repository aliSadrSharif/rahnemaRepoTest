import type { ProfileInfo } from "@/Types/Profile";
import EditProfileButton from "./EditProfileButton";
import UserInfoDetail from "./UserInfoDetail";
function UserInfo({
  profilePhotoUrl,
  username,
  firstName,
  lastName,
  userBio,
}: ProfileInfo) {
  return (
    <div className="flex flex-col gap-4 ">
      <UserInfoDetail
        profilePhotoUrl={profilePhotoUrl}
        username={username}
        firstName={firstName}
        lastName={lastName}
        userBio={userBio}
      />
      <EditProfileButton />
    </div>
  );
}

export default UserInfo;

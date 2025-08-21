import type { ProfileInfo } from "@/Types/Profile";
import EditProfileButton from "./EditProfileButton";
import UserInfoDetail from "./UserInfoDetail";
function UserInfo({
  profilePhotoUrl,
  username,
  firstName,
  lastName,
  userNickName,
  userBio,
}: ProfileInfo) {
  return (
    <div className="flex flex-col gap-4 ">
      <UserInfoDetail
        profilePhotoUrl={profilePhotoUrl}
        username={username}
        firstName={firstName}
        lastName={lastName}
        userNickName={userNickName}
        userBio={userBio}
      />
      <EditProfileButton />
    </div>
  );
}

export default UserInfo;

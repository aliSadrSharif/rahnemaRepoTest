import type { ProfileInfo, UserSomeFields } from "@/Types/Profile";
import UserInfoDetail from "./UserInfoDetail";
import { ModalEditProfile } from "./ModalEditProfile";
import ModalFollowersAndFollowings from "./ModalFollowersAndFollowings";
function UserInfo({
  profilePhoto,
  username,
  firstName,
  lastName,
  userBio,
}: ProfileInfo) {


  

  return (
    <div className="flex items-center gap-4 sm:flex-row sm:justify-between flex-col">
      <UserInfoDetail
        profilePhoto={profilePhoto}
        username={username}
        firstName={firstName}
        lastName={lastName}
        userBio={userBio}
      />
      <div className="flex gap-3 ">
        <ModalFollowersAndFollowings
          followersOrFollowing={"followers"}
          
          username={username}
        />
        <ModalFollowersAndFollowings
          followersOrFollowing={"followings"}
          
          username={username}
        />
      </div>
      <div className="max-sm:w-full">
        <ModalEditProfile />
      </div>
    </div>
  );
}

export default UserInfo;

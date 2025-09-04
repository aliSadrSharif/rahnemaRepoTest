import { ModalEditProfile } from "./ModalEditProfile";
import { useState } from "react";
import { Button } from "../ui/button";
import type { ProfileInfo, UserSomeFields } from "@/Types/Profile";
import ModalFollowersAndFollowings from "./ModalFollowersAndFollowings";
function UserInfo({
  profilePhoto,
  username,
  firstName,
  lastName,
  userBio,
  followerCount,
  followingCount,
  postCount,
  isOwner,
}: ProfileInfo) {
  const [isfollow, setIsFollow] = useState<Boolean>(false);

  return (
    <div>
      {isOwner && <h1 className="mb-10 font-bold text-xl">صفحه من</h1>}
      <div className="flex items-center gap-4 sm:flex-row sm:justify-between flex-col">
        <div className="flex w-full  items-center gap-6">
          <img
            src={profilePhoto}
            className="sm:w-2/12 w-5/12 aspect-square bg-slate-200 rounded-full"
          />
          <div className="flex flex-col w-11/12 gap-3 ">
            <div className="flex  items-center gap-2 pt-3 sm:p-0">
              <div className=" font-bold text-xl flex gap-1">
                <span>{firstName}</span> <span>{lastName}</span>
              </div>
              <div className="py-2 mr-2 font-[Montserrat] text-sm font-normal">
                {username}@
              </div>
              <div>
                {!isOwner && (
                  <Button
                    onClick={() => setIsFollow((isfollow) => !isfollow)}
                    className={
                      isfollow
                        ? "bg-white hidden sm:flex hover:bg-rose-100 border border-primary text-primary"
                        : "hidden sm:flex"
                    }
                  >
                    {isfollow ? "دنبال نکردن" : "دنبال کردن"}
                  </Button>
                )}
              </div>
            </div>
            <div className=" w-full">
              <span className="text-amber-500">
                <ModalFollowersAndFollowings
                  followersOrFollowing={"followers"}
                  username={username}
                />{" "}
                {followerCount}{" "}
              </span>
              |
              <span className="text-amber-500">
                {" "}
                <ModalFollowersAndFollowings
                  followersOrFollowing={"followings"}
                  username={username}
                />{" "}
                {followingCount}{" "}
              </span>
              | {postCount} پست
            </div>
            <div className="font-normal text-sm text-[#A5A5A5]">{userBio}</div>
            {!isOwner && (
              <Button
                onClick={() => setIsFollow((isfollow) => !isfollow)}
                className={
                  isfollow
                    ? "bg-white flex sm:hidden hover:bg-rose-100 border border-primary text-primary"
                    : "flex sm:hidden"
                }
              >
                {isfollow ? "دنبال نکردن" : "دنبال کردن"}
              </Button>
            )}
          </div>
        </div>
        {isOwner && (
          <div className="max-sm:w-full">
            <ModalEditProfile />
          </div>
        )}
      </div>
    </div>
  );
}

export default UserInfo;

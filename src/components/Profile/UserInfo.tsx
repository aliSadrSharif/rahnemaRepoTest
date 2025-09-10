import { ModalEditProfile } from "./ModalEditProfile";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import type { FollowStatus, ProfileInfo } from "@/Types/Profile";
import ModalFollowersAndFollowings from "./ModalFollowersAndFollowings";
import { useFollow } from "@/Pages/Profile/api/useFollow";
import { useParams } from "react-router-dom";
import { useUnfollow } from "@/Pages/Profile/api/useUnFollow";
function UserInfo({
  profilePhoto,
  username,
  firstName,
  lastName,
  userBio,
  followersCount,
  followingCount,
  postCount,
  isFollowed,
  isOwner,
}: ProfileInfo) {
  const { usernameId } = useParams();
  const [isFollowedState, setIsFollowedState] =
    useState<FollowStatus>(isFollowed);
  const { mutate: follow } = useFollow();
  const { mutate: unFollow } = useUnfollow();
  const followHandler = () => {
    setIsFollowedState((prev) => {
      const next = prev === "followed" ? "notFollowed" : "followed";
      if (usernameId) {
        if (next === "followed") {
          follow(usernameId);
        } else {
          unFollow(usernameId);
        }
      }
      return next;
    });
  };
  useEffect(() => {
    setIsFollowedState(isFollowed);
  }, [isFollowed]);
  console.log(isFollowed);
  console.log(isFollowedState);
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
                <span>{lastName}</span>
                <span>{firstName}</span>
              </div>
              <div className="py-2 mr-2 font-[Montserrat] text-sm font-normal">
                {username}@
              </div>
              <div>
                {!isOwner && (
                  <Button
                    onClick={followHandler}
                    className={
                      isFollowedState
                        ? "bg-white hidden sm:flex hover:bg-rose-100 border border-primary text-primary"
                        : "hidden sm:flex"
                    }
                  >
                    {isFollowedState === "followed"
                      ? "دنبال نکردن"
                      : "دنبال کردن"}
                  </Button>
                )}
              </div>
            </div>
            <div className=" w-full text-amber-500 flex gap-4">
              <span className="text-amber-500 ">
                {followersCount?.toString() + " "}
                <ModalFollowersAndFollowings
                  followersOrFollowing={"followers"}
                  username={username}
                />
              </span>
              <p>|</p>
              <span className="text-amber-500">
                {followingCount?.toString() + " "}
                <ModalFollowersAndFollowings
                  followersOrFollowing={"followings"}
                  username={username}
                />
              </span>
              <p>|</p> {postCount} پست
            </div>
            <div className="font-normal text-sm text-[#A5A5A5]">{userBio}</div>
            {!isOwner && (
              <Button
                onClick={followHandler}
                className={
                  isFollowedState
                    ? "bg-white flex sm:hidden hover:bg-rose-100 border border-primary text-primary"
                    : "flex sm:hidden"
                }
              >
                {isFollowedState ? "دنبال نکردن" : "دنبال کردن"}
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

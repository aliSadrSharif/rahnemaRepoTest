import React from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import type { FollowerOrFollowing, UserSomeFields } from "@/Types/Profile";
import profileExample from "../../Assets/Images/profileExample.svg";
import threeDots from "../../Assets/Images/threeDots.svg";
import { useGetFollowings } from "../../Pages/Profile/api/useGetFollowings";
import { useGetFollowers } from "../../Pages/Profile/api/useGetFollowers";
const ModalFollowersAndFollowings = ({
  followersOrFollowing,
  username,
}: {
  followersOrFollowing: FollowerOrFollowing;
  username: string;
}) => {
  const { data } =
    followersOrFollowing === "followers"
      ? useGetFollowers(username)
      : useGetFollowings(username);

  const users: UserSomeFields[] = [
    {
      profilePhoto: profileExample,
      username: "متین دهقان",
      followersCount: 170,
    },
    {
      profilePhoto: profileExample,
      username: "متین دهقان",
      followersCount: 170,
    },
    {
      profilePhoto: profileExample,
      username: "متین دهقان",
      followersCount: 170,
    },
    {
      profilePhoto: profileExample,
      username: "متین دهقان",
      followersCount: 170,
    },
    {
      profilePhoto: profileExample,
      username: "متین دهقان",
      followersCount: 170,
    },
    {
      profilePhoto: profileExample,
      username: "متین دهقان",
      followersCount: 170,
    },
    {
      profilePhoto: profileExample,
      username: "متین دهقان",
      followersCount: 170,
    },
    {
      profilePhoto: profileExample,
      username: "متین دهقان",
      followersCount: 170,
    },
    {
      profilePhoto: profileExample,
      username: "متین دهقان",
      followersCount: 170,
    },
    {
      profilePhoto: profileExample,
      username: "متین دهقان",
      followersCount: 170,
    },
  ];

  return (
    <Dialog>
      <DialogTrigger asChild className="hover:cursor-pointer">
        <span>
          {followersOrFollowing === "followers" ? "دنبال کننده" : "دنبال شونده"}
        </span>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] max-h-[672px] px-18 py-14">
        <DialogHeader>
          <DialogTitle className="flex justify-center items-center">
            {followersOrFollowing === "followers"
              ? "دنبال کننده‌ها"
              : "دنبال شونده‌ها"}
          </DialogTitle>
          <DialogDescription></DialogDescription>
        </DialogHeader>

        <div className="max-h-[360px] overflow-y-auto flex flex-col gap-4 pr-2  ">
          {users.map((user, index) => (
            <div className="flex flex-col gap-4" key={index}>
              <div className="flex">
                <div className="flex justify-end items-center">
                  <img className="w-6 h-6" src={threeDots} alt="options" />
                </div>
                <div className="flex flex-col w-full mr-2 gap-2">
                  <span className="[direction:rtl] text-[13px]/5 font-bold">
                    {user.username}
                  </span>
                  <span className="[direction:rtl] text-[11px]/5">
                    {user.followersCount + " "}هزار دنبال کننده
                  </span>
                </div>
                <div className="flex justify-center items-center w-14">
                  <img
                    src={user.profilePhoto}
                    className="rounded-[20px] w-14 h-14"
                    alt="profile"
                  />
                </div>
              </div>
              {index !== users.length - 1 && (
                <div className="h-0 w-full border border-[#A5A5A5]"></div>
              )}
            </div>
          ))}
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button className="w-19 rounded-3xl px-4 py-2 bg-[#EA5A69]">
              بستن
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ModalFollowersAndFollowings;

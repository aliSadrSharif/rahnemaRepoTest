import React from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Bookmark } from "lucide-react";
import { Heart } from "lucide-react";
import pencil from "../../Assets/Images/pencil.svg";
import profileAvatar from "../../Assets/Images/profileExample.svg";
import type { GetPostResponse } from "@/Types/Post";
import { Link } from "react-router-dom";
const username = "matin ";
export function PostInfo(props: GetPostResponse) {
  return (
    <Card>
      <CardHeader>
        <CardDescription>
          <div>
            <div className="flex gap-2 items-center justify-end">
              <span>{username}</span>
              <img src={profileAvatar} />
            </div>
            <button className=" rounded-[100px] bg-primary text-white flex  justify-center items-center px-4 py-2 gap-2">
              <span>ویرایش پست</span>
              <img src={pencil} />
            </button>
          </div>
        </CardDescription>
      </CardHeader>
      <span className="flex justify-end">createdAt</span>
      <CardContent className="text-sm/8 [direction:rtl]">
        <p>
         {props.caption}
        </p>
        <div className="flex gap-2">
          {props.mentionedUsers?.map((user, index) => {
            return (
              <div className="px-2 rounded-sm bg-[#F6881F] text-white" key={index}>
                <Link className="text-sm/4" to={`/profile/${user}`}>{user}</Link>
              </div>
            );
          })}
        </div>
      </CardContent>
      <CardFooter>
        <div className="flex flex-col items-center gap-2">
          <button>
            <Bookmark className="text-primary" />
          </button>
          <span className="text-primary">{props.bookmarkedCount}</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <button>
            <Heart className="text-primary" />
          </button>
          <span className="text-primary">{props.likeCount}</span>
        </div>
      </CardFooter>
    </Card>
  );
}

export default PostInfo;

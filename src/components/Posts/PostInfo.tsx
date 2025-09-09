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
import { Link } from "react-router-dom";
import { useLikePost } from "../../Pages/Profile/api/useLikePost";
import useUnLikePost from "../../Pages/Profile/api/useUnLikePost";
import { useBookmark } from "@/Pages/Profile/api/useBookmark";
import { useUnBookmark } from "@/Pages/Profile/api/useUnBookmark";
import { useGetPost } from "@/Pages/Profile/api/useGetPost";
import profileAvatar from "../../Assets/Images/profileAvatar.svg";
export function PostInfo({
  postId,
  isOpen,
}: {
  postId: string;
  isOpen: boolean;
}) {
  const { data } = useGetPost(postId, isOpen);
  const post = data?.data;

  const { mutate: likePost } = useLikePost();
  const { mutate: unlikePost } = useUnLikePost();
  const { mutate: bookmark } = useBookmark();
  const { mutate: unBookmark } = useUnBookmark();

  const handleToggleLike = () => {
    post?.isLiked ? unlikePost(postId) : likePost(postId);
  };

  const handleToggleBookmark = () => {
    post?.isBookmarked ? unBookmark(postId) : bookmark(postId);
  };

  if (!post) return null;
  return (
    <Card className="w-1/2 border-0 shadow-none bg-[#F5F5F5]">
      <CardHeader>
        <CardDescription className="w-full">
          <div className="w-full flex flex-row-reverse">
            <div className="flex gap-4 items-center justify-end grow">
              <span className="text-black text-base/6">
                {post.ownerUsername}
              </span>
              <img
                className="w-12 h-12 rounded-3xl border border-gray-800"
                src={
                  post.ownerProfilePhoto
                    ? post.ownerProfilePhoto
                    : profileAvatar
                }
              />
            </div>
            {post.isOwner && (
              <button className=" rounded-[100px] bg-primary text-white flex  justify-center items-center px-4 gap-2 my-2">
                <span>ویرایش پست</span>
                <img src={pencil} />
              </button>
            )}
          </div>
        </CardDescription>
      </CardHeader>
      <span className="flex justify-end pr-6"></span>
      <CardContent className="text-sm/8 [direction:rtl] flex flex-col gap-4">
        <p className="overflow-y-scroll overflow-x-hidden h-auto max-h-45">
          {post.caption}
        </p>
        <div className="flex gap-2 mt-2">
          {post.mentionedUsers?.map((user, index) => {
            return (
              <div
                className="px-2 rounded-sm bg-[#F6881F] text-white"
                key={index}
              >
                <Link className="text-sm/4" to={`/profile/${user}`}>
                  {user}
                </Link>
              </div>
            );
          })}
        </div>
      </CardContent>
      <CardFooter className="flex gap-4">
        <div className="flex flex-col items-center gap-2">
          <button onClick={handleToggleBookmark}>
            <Bookmark
              className="text-primary cursor-pointer"
              fill={post.isBookmarked ? "#EA5A69" : "none"}
              stroke={post.isBookmarked ? "#EA5A69" : "currentColor"}
            />
          </button>
          <span className="text-primary">{post.bookmarkedCount}</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <button onClick={handleToggleLike}>
            <Heart
              className="text-primary cursor-pointer"
              fill={post.isLiked ? "#EA5A69" : "none"}
              stroke={post.isLiked ? "#EA5A69" : "currentColor"}
            />
          </button>
          <span className="text-primary">{post.likeCount}</span>
        </div>
      </CardFooter>
    </Card>
  );
}

export default PostInfo;

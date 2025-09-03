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

import { useGetPost } from "@/Pages/Profile/api/useGetPost";
import { PostCarousel } from "../Posts/PostCarousel";
import PostInfo from "./PostInfo";
import type { GetPostResponse } from "@/Types/Post";
export function ModalPost(props: { photoLink: string; postId: string }) {
  const { data } = useGetPost(props.postId);

  const postInfo:GetPostResponse = {
    postId : data?.data?.postId ?? 'post1',
    postPhotos : data?.data?.postPhotos ?? ['1', '2', '3'],
    ownerProfilePhoto : data?.data?.ownerProfilePhoto ?? 'profile1',
    ownerUsername : data?.data?.ownerUsername ?? 'user1',
    createdAt : data?.data?.createdAt ?? new Date,
    caption : data?.data?.caption ?? 'caption',
    mentionedUsers : data?.data?.mentionedUsers ?? ['user1', 'user2', 'user3'],
    likeCount : data?.data?.likeCount ?? 10,
    bookmarkedCount : data?.data?.bookmarkedCount ?? 14,
    isOwner : data?.data?.isOwner ?? true
  }
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="w-38 h-38 min-w-38 min-h-38 md:w-76 md:h-76 basis-1/3">
          <img
            src={props.photoLink}
            className="w-full h-full rounded-3xl px-2 py-2 aspect-square "
          />
        </button>
      </DialogTrigger>
      <DialogHeader>
        <DialogTitle></DialogTitle>
        <DialogDescription></DialogDescription>
      </DialogHeader>
      <DialogContent className=" w-[1200px] ">
        <div className="flex w-[1200px]">
          <PostInfo postId={postInfo.postId} postPhotos={postInfo.postPhotos} ownerProfilePhoto={postInfo.ownerProfilePhoto}
          ownerUsername={postInfo.ownerUsername} createdAt={postInfo.createdAt} caption={postInfo.caption} mentionedUsers={postInfo.mentionedUsers}
            likeCount={postInfo.likeCount} bookmarkedCount={postInfo.bookmarkedCount} isOwner={postInfo.isOwner}
          />
          <PostCarousel />
        </div>

        {/* <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter> */}
      </DialogContent>
    </Dialog>
  );
}

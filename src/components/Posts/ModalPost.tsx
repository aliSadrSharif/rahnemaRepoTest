import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useGetPost } from "../../Pages/Profile/api/useGetPost";
import { PostCarousel } from "../Posts/PostCarousel";
import PostInfo from "./PostInfo";
import type { GetPostResponse } from "@/Types/Post";
import { useQueryClient } from "@tanstack/react-query";

export function ModalPost(props: { photoLink: string; postId: string }) {
  const [isOpen, setOpen] = useState(false);
  const [postInfo, setPostInfo] = useState<GetPostResponse | null>(null);
  const queryClient = useQueryClient();

  const { data, isSuccess } = useGetPost(props.postId, isOpen);

  // Initial load
  useEffect(() => {
    if (isSuccess && data?.data) {
      setPostInfo(data.data);
    }
  }, [isSuccess, data]);

  // Sync cache updates to local state
  useEffect(() => {
    const unsubscribe = queryClient.getQueryCache().subscribe(() => {
      const updated = queryClient.getQueryData<{ data: GetPostResponse }>([
        "post",
        props.postId,
      ]);
      if (updated?.data) {
        setPostInfo(updated.data);
      }
    });
    return unsubscribe;
  }, [props.postId, queryClient]);

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="w-38 h-38 min-w-38 min-h-38 md:w-76 md:h-76 basis-1/3">
          <img
            src={props.photoLink}
            className="w-full h-full rounded-3xl px-2 py-2 aspect-square"
          />
        </button>
      </DialogTrigger>
      <DialogHeader>
        <DialogTitle></DialogTitle>
        <DialogDescription></DialogDescription>
      </DialogHeader>
      <DialogContent className="w-full !max-w-[95vw] sm:!max-w-[95vw] md:!max-w-[800px] lg:!max-w-[1247px] flex h-7/8 justify-center items-center">
        {postInfo && <PostInfo postId={props.postId} isOpen={isOpen} />}
        {postInfo && <PostCarousel postPhotos={postInfo.postPhotos} />}
      </DialogContent>
    </Dialog>
  );
}

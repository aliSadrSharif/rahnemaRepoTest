import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Pencil } from "lucide-react";
import ProgressBar from "./ProgressBar";
import EditPhotoUploader from "./EditPostPhotoUploader";
import NewPostCaption from "./NewPostCaption";
import NewPostMention from "./NewPostMention";
import { useEffect, useState } from "react";
import type { Stages } from "../../Types/Profile";
import { useGetUserPosts } from "../../Pages/Profile/api/useGetUserPosts";
import errorIcon from "../../assets/Images/errorIcon.svg";
import { toast } from "sonner";
import { useGetPost } from "@/Pages/Profile/api/useGetPost";
import { useEditPost } from "@/Pages/Profile/api/useEditPost";

export default function ModalEditPost({ postId }: { postId: string }) {
  const { data, isSuccess } = useGetPost(postId, true);

  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState<Stages>(1);
  const [urls, setUrls] = useState<string[]>([]);
  const [images, setImages] = useState<File[]>([]);
  const [caption, setCaption] = useState<string>("");
  const [mention, setMention] = useState<string>("");
  const [imagesExist, setimagesExist] = useState<boolean>(true);

  const { mutate: editPost } = useEditPost(postId);

  useEffect(() => {
    if (isSuccess && data?.data?.postPhotos) {
      setUrls(data.data.postPhotos);
    }
  }, [isSuccess, data]);

  const handleNextStage = () => {
    if (stage === 1) {
      if (images.length > 0) setStage(2);
      else {
        setimagesExist(false);
      }
    } else if (stage === 2) {
      setStage(3);
    } else {
      editPost(
        { postId, urls, images, caption, mentionedUsers: mention },
        {
          onSuccess: () => {
            toast.success("پست جدیدت ثبت شد", {
              style: {
                backgroundColor: "#4CAF50",
                color: "white",
              },
            });
            setStage(1);
            setOpen(false);
            useGetUserPosts();
          },
        }
      );
    }
  };

  const handleRegret = () => {
    setimagesExist(true);
    setImages([]);
    setStage(1);
    setCaption("");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          onClick={() => setOpen(true)}
          className="rounded-[100px] bg-primary text-white flex  justify-center items-center px-4 gap-2 my-2"
        >
          <span className="hidden sm:flex">ویرایش پست</span>
          <Pencil />
        </Button>
      </DialogTrigger>

      <DialogContent
        className="w-full h-full sm:w-6/12 sm:h-8/12 flex flex-col"
        onInteractOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <DialogHeader className="h-5/12 flex justify-center items-center">
          <DialogTitle className="w-full h-full">
            <ProgressBar stage={stage} />
          </DialogTitle>
        </DialogHeader>

        <div className="w-full h-full px-10 flex flex-col gap-10">
          {stage === 1 ? (
            <EditPhotoUploader
              setImages={setImages}
              images={images}
              url={urls}
              setUrl={setUrls}
              setimagesExist={setimagesExist}
            />
          ) : stage === 2 ? (
            <NewPostCaption setCaption={setCaption} caption={caption} />
          ) : (
            <NewPostMention setMention={setMention} mention={mention} />
          )}
        </div>
        {stage === 1 && !imagesExist && (
          <div className="flex gap-2 justify-end">
            <span className="text-red-500 text-sm flex justify-end">
              پست نمیتواند بدون عکس باشد
            </span>
            <img src={errorIcon} className="w-4 h-4" />
          </div>
        )}
        <DialogFooter className="flex flex-row justify-between gap-4 h-2/12 sm:border-none border-t-2 border-slate-300 pt-3">
          <DialogClose asChild>
            <Button
              onClick={handleRegret}
              className="bg-white hover:bg-slate-200 text-black"
            >
              پشیمون شدم
            </Button>
          </DialogClose>

          <Button onClick={handleNextStage}>
            {stage === 3 ? "ایجاد پست" : "بعدی"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

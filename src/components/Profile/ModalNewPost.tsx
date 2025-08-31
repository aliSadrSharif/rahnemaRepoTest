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
import { CirclePlus } from "lucide-react";
import ProgressBar from "./ProgressBar";
import PhotoUploader from "./NewPostPhotoUploader";
import NewPostCaption from "./NewPostCaption";
import { useState } from "react";
import type { Stages } from "../../Types/Profile";
import { useNewPost } from "@/Pages/Profile/api/useNewPost";
import { useNewPostCaption } from "@/Stores/NewPostStore";
import { useGetUserPosts } from "@/Pages/Profile/api/useGetUserPosts";

export default function ModalEditProfile() {
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState<Stages>(1);
  const [images, setImages] = useState<File[]>([]);
  const [caption, setCaption] = useState<string>("");
  const { mutate: createPost } = useNewPost();

  const handleNextStage = () => {
    if (stage === 1) {
      setStage(2);
    } else {
      createPost(
        { postImages: images, caption },
        {
          onSuccess: () => {
            setStage(1);
            setOpen(false);
            useGetUserPosts();
          },
        }
      );
    }
  };

  const handleRegret = () => {
    setImages([]);
    setStage(1);
    setCaption("");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          onClick={() => setOpen(true)}
          className="rounded-full w-full h-full"
        >
          <CirclePlus />
          ایجاد پست جدید
        </Button>
      </DialogTrigger>

      <DialogContent className="w-full h-full sm:w-6/12 sm:h-8/12 flex flex-col">
        <DialogHeader className="h-5/12 flex justify-center items-center">
          <DialogTitle className="w-full h-full">
            <ProgressBar stage={stage} />
          </DialogTitle>
        </DialogHeader>

        <div className="w-full h-full">
          {stage === 1 ? (
            <PhotoUploader setImages={setImages} images={images} />
          ) : (
            <NewPostCaption setCaption={setCaption} caption={caption} />
          )}
        </div>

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
            {stage === 1 ? "بعدی" : "ایجاد پست"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

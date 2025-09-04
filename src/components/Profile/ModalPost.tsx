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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useGetPost } from "@/Pages/Profile/api/useGetPost";
import { PostCarousel } from "../Posts/PostCarousel";
export function ModalPost(props: { photoLink: string; postId: string }) {
  const { data } = useGetPost(props.postId);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="w-38 h-38 min-w-38 min-h-38 md:w-76 md:h-76 basis-1/3">
          <img
            src={props.photoLink}
            className="w-full h-full rounded-3xl px-2 py-2 aspect-square "
          />
        </div>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <div className="flex">
          <PostCarousel />
          <div></div>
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

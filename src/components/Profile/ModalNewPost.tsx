import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
// import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { CirclePlus } from "lucide-react";
import ProgressBar from "./progressBar";

export default function ModalEditProfile() {
  return (
    <Dialog>
      <DialogTrigger className="w-full">
        <Button className="rounded-full w-full h-full">
          <CirclePlus />
          ایجاد پست جدید
        </Button>
      </DialogTrigger>
      <DialogContent className="w-full h-full sm:w-6/12 sm:h-8/12 flex flex-col">
        <DialogHeader className="h-5/12">
          <DialogTitle className="w-full h-full bg-emerald-300 flex justify-center">
            <div>
              <ProgressBar />
            </div>
          </DialogTitle>
        </DialogHeader>
        <div className="w-full h-full bg-blue-300">
          {/* body */}

          {/* endbody */}
        </div>
        <DialogFooter className="flex flex-row justify-between gap-4 h-2/12 sm:border-none border-t-2 border-slate-300 pt-3">
          <DialogClose asChild>
            <Button className="bg-white hover:bg-slate-200 text-black">
              پشیمون شدم
            </Button>
          </DialogClose>
          <Button>بعدی</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

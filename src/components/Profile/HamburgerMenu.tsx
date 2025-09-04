import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import Navbar from "./Navbar";

export function HamburgerMenu() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Menu className="sm:hidden" />
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle></SheetTitle>
          <SheetDescription></SheetDescription>
        </SheetHeader>

        <SheetFooter>
          <SheetClose asChild>
            <div dir="rtl" className="py-8 flex flex-col gap-5">
              <Navbar />
            </div>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

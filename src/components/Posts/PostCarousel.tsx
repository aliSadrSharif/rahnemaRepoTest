import * as React from "react";
import code from "../../Assets/Images/1.jpg";
import { Card, CardContent } from "@/components/ui/card";
import { Expand } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export function PostCarousel() {
  return (
    <Carousel className="w-4/10">
      <div className="w-full flex justify-end pr-6 ">
        <Expand className="text-primary w-10 h-10 mb-2" />
      </div>
      <CarouselContent className="w-full p-0 flex items-center justify-center">
        {Array.from({ length: 5 }).map((_, index) => (
          <CarouselItem
            key={index}
            className="basis-full  max-w-130 max-h-130 mx-1 "
          >
            <img src={code} className="aspect-square rounded-3xl" />
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className=" flex justify-center gap-2 mt-1">
        <CarouselPrevious className="static bg-[#F5F5F5] border-0  translate-y-0" />
        <CarouselNext className="static bg-[#F5F5F5] border-0  translate-y-0" />
      </div>
    </Carousel>
  );
}

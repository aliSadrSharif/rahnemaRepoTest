import { useState } from "react";
import blackTik from "../../assets/Images/blackTik.svg";
import captionDot from "../../assets/Images/captionDot.svg";

import { cn } from "@/lib/utils";

type Stages = 1 | 2 | 3;

function ProgressBar() {
  const [stage, setStage] = useState<Stages>(3);
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="flex flex-col gap-1 items-center">
        <div
          className={cn(
            "w-5 h-5 rounded-full border",
            stage >= 1 ? " border-black" : " border-[#A5A5A5]"
          )}
        >
          <img
            className={cn("w-full h-full ", stage >= 1 ? "block" : "hidden")}
            src={stage === 1 ? captionDot : blackTik}
          />
        </div>
        <span
          className={cn(
            "text-[10px]/4 ",
            stage >= 1 ? "font-bold text-black" : "text-[#A5A5A5]"
          )}
        >
          عکس
        </span>
      </div>
      <div
        className={cn(
          "w-11 h-0 border  mb-5 -mr-0.5 ",
          stage >= 2 ? " border-black" : " border-[#A5A5A5]"
        )}
      ></div>
      <div className="flex flex-col gap-1 items-center">
        <div
          className={cn(
            "w-5 h-5 rounded-full border",
            stage >= 2 ? " border-black" : " border-[#A5A5A5]"
          )}
        >
          <img
            className={cn("w-full h-full ", stage >= 2 ? "block" : "hidden")}
            src={stage > 1 && stage === 2 ? captionDot : blackTik}
          />
        </div>
        <span
          className={cn(
            "text-[10px]/4 ",
            stage >= 2 ? "font-bold text-black" : "text-[#A5A5A5]"
          )}
        >
          متن
        </span>
      </div>
      <div
        className={cn(
          "w-11 h-0 border border-black mb-5  -ml-2 ",
          stage === 3 ? " border-black" : " border-[#A5A5A5]"
        )}
      ></div>
      <div className="flex flex-col gap-1 items-center">
        <div
          className={cn(
            "w-5 h-5 rounded-full border",
            stage >= 3 ? " border-black" : " border-[#A5A5A5]"
          )}
        >
          <img
            className={cn("w-full h-full ", stage >= 3 ? "block" : "hidden")}
            src={stage > 2 && stage === 3 ? captionDot : ""}
          />
        </div>
        <span
          className={cn(
            "text-[10px]/4 ",
            stage >= 3 ? "font-bold text-black" : "text-[#A5A5A5]"
          )}
        >
          تنظیمات
        </span>
      </div>
    </div>
  );
}

export default ProgressBar;

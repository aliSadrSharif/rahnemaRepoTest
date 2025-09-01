import React, { type SetStateAction } from "react";

function NewPostMention({
  mention,
  setMention,
}: {
  mention: string;
  setMention: React.Dispatch<SetStateAction<string>>;
}) {
  return (
    <div className="flex flex-col gap-4 w-full">
      <span className="text-sm font-normal flex justify-center">
        :اینجا میتونی دوستات رو منشن کنی
      </span>
      <textarea
        onChange={(e) => setMention(e.target.value)}
        value={mention}
        className="h-19 border border-[#A5A5A5] rounded-[10px] resize-none mt-2 bg-white mx-4 p-3 text-xs"
      />
    </div>
  );
}

export default NewPostMention;

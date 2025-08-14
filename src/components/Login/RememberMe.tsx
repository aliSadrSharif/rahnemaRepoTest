import React from 'react'

function RememberMe() {
  return (
    <div className="flex flex-row-reverse justify-end gap-2 items-center">
      <label className="font-[Iran-Sans] text-xs/5">من به خاطر بسپار</label>
      <input type="checkbox" className="rounded w-3 h-3 accent-[#191919] " />
    </div>
  );
}

export default RememberMe
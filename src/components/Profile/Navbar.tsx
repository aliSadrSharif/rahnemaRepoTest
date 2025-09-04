import { elements } from "@/consts/navbarConsts";
import clsx from "clsx";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <>
      {elements.map((e) => (
        <NavLink
          key={e.route}
          to={e.route}
          className={({ isActive }) =>
            clsx(
              "flex items-center border shadow-xl sm:shadow-none border-[#A5A5A5] sm:border-0 gap-3 p-3 rounded-full transition",
              isActive
                ? "sm:bg-background bg-slate-200 shadow-md"
                : "bg-none hover:bg-slate-100"
            )
          }
        >
          {e.icon}
          {e.name}
        </NavLink>
      ))}
    </>
  );
}

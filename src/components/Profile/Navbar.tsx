import { elements } from "@/consts/navbarConsts";
import clsx from "clsx";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="flex flex-col h-full p-5 gap-4 ">
      {elements.map((e) => (
        <NavLink
          key={e.route}
          to={e.route}
          className={({ isActive }) =>
            clsx(
              "flex items-center gap-3 p-3 rounded-full transition",
              isActive
                ? "bg-background shadow-md"
                : "bg-none hover:bg-slate-100"
            )
          }
        >
          {e.icon}
          {e.name}
        </NavLink>
      ))}
    </div>
  );
}

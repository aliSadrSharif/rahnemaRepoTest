import clsx from "clsx";
import { Bell, MessageCircleMore, Pin, Save, Tag } from "lucide-react";
import { NavLink } from "react-router-dom";
const elements = [
  { name: "صفحه من", route: "/profile", icon: <Pin /> },
  { name: "ذخیره‌ها", route: "/highlight", icon: <Save /> },
  { name: "پیام‌ها", route: "/messages", icon: <MessageCircleMore /> },
  { name: "اعلانات", route: "/notifications", icon: <Bell /> },
  { name: "تگ‌شده‌ها", route: "/tags", icon: <Tag /> },
];

export default function Navbar() {
  return (
    <div className="flex flex-col h-screen p-5 gap-4 ">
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

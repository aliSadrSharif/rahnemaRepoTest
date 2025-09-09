import { Bell, Bookmark, Tag } from "lucide-react";
import homeIcon from "../Assets/Images/myPageNavIcon.svg";
import messageIcon from "../Assets/Images/messagesNavIcon.svg";
export const elements = [
  { name: "صفحه من", route: "/dashboard", icon: <img src={homeIcon} /> },
  { name: "ذخیره‌ها", route: "/highlight", icon: <Bookmark fill="black" /> },
  {
    name: "پیام‌ها",
    route: "/messages",
    icon: <img src={messageIcon} />,
  },
  { name: "اعلانات", route: "/notifications", icon: <Bell fill="black" /> },
  { name: "تگ‌شده‌ها", route: "/tags", icon: <Tag strokeWidth={3} /> },
];

import { Bell, MessageCircleMore, Pin, Save, Tag } from "lucide-react";

export const elements = [
  { name: "صفحه من", route: "/dashboard", icon: <Pin /> },
  { name: "ذخیره‌ها", route: "/highlight", icon: <Save /> },
  { name: "پیام‌ها", route: "/messages", icon: <MessageCircleMore /> },
  { name: "اعلانات", route: "/notifications", icon: <Bell /> },
  { name: "تگ‌شده‌ها", route: "/tags", icon: <Tag /> },
];

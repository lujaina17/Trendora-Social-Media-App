import { Card } from "@heroui/react";
import { NavLink } from 'react-router-dom';
import { Home, FileText, Bookmark, Bell } from "lucide-react"; 
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export default function Sidebar() {
  // جلب عدد غير المقروء وتحديثه كل 5 ثواني
  const { data: unreadData } = useQuery({
    queryKey: ["unread-count"],
    queryFn: () => axios.get("https://route-posts.routemisr.com/notifications/unread-count", {
      headers: { token: localStorage.getItem("token") }
    }),
    refetchInterval: 5000, 
  });

  const unreadCount = unreadData?.data?.count || 0;

  const menuItems = [
    { label: "Feed", icon: <Home size={20} />, path: '/' },
    { label: "Notifications", icon: <Bell size={20} />, path: "/notifications", count: unreadCount },
    { label: "My Posts", icon: <FileText size={20} />, path: "/myPosts" },
    { label: "Saved", icon: <Bookmark size={20} />, path: "/saved" },
  ];

  return (
    <Card className="p-2 border-none shadow-sm bg-white">
      <div className="flex flex-col gap-1 text-start">
        {menuItems.map((item) => (
          <NavLink key={item.label} to={item.path} className={({ isActive }) => 
            `flex items-center justify-between p-3 rounded-xl transition-all ${isActive ? "bg-[#e7f3ff] text-[#1877f2] font-bold" : "hover:bg-gray-100 text-gray-600 font-medium"}`
          }>
            <div className="flex items-center gap-3">
              {item.icon}
              <span className="text-sm">{item.label}</span>
            </div>
            {item.label === "Notifications" && unreadCount > 0 && (
              <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                {unreadCount > 9 ? "+9" : unreadCount}
              </span>
            )}
          </NavLink>
        ))}
      </div>
    </Card>
  );
}
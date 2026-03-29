import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Card, Button, Avatar, Spinner } from "@heroui/react";
import { CheckCheck, BellOff, Heart, MessageSquare, UserPlus, Share2 } from "lucide-react";
import toast from "react-hot-toast";
import { useState } from "react";

export default function Notifications() {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState("all");

  const { data: res, isLoading } = useQuery({
    queryKey: ["notifications"],
    queryFn: () => axios.get("https://route-posts.routemisr.com/notifications?limit=20", {
      headers: { token: localStorage.getItem("token") }
    }),
    refetchInterval: 5000, 
  });

  // 🔥 الوصول للداتا بناءً على الـ JSON الجديد بتاعك
  const allNotifs = res?.data?.data?.notifications || [];

  const { mutate: markAsRead } = useMutation({
    mutationFn: (id) => axios.patch(`https://route-posts.routemisr.com/notifications/${id}/read`, {}, {
      headers: { token: localStorage.getItem("token") }
    }),
    onSuccess: () => {
      queryClient.invalidateQueries(["notifications"]);
      queryClient.invalidateQueries(["unread-count"]);
    }
  });

  // فلترة الداتا بأمان
  const unreadCount = allNotifs.filter(n => n.isRead === false).length;
  const displayed = filter === "unread" ? allNotifs.filter(n => n.isRead === false) : allNotifs;

  const getNotificationText = (type) => {
    const types = {
      "share_post": "shared your post",
      "like_post": "liked your post",
      "comment_post": "commented on your post",
      "follow": "started following you"
    };
    return types[type] || "interacted with your content";
  };

  if (isLoading) return <div className="flex justify-center p-20"><Spinner size="lg" /></div>;

  return (
    <div className="max-w-[850px] mx-auto py-8 px-4 text-start font-sans">
      <Card className="p-6 border-none shadow-sm bg-white rounded-[20px]">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-black text-gray-800">Notifications</h2>
          <Button 
            variant="flat" 
            color="primary" 
            size="sm" 
            startContent={<CheckCheck size={18} />} 
            onPress={() => axios.patch("https://route-posts.routemisr.com/notifications/read-all", {}, { 
              headers: { token: localStorage.getItem("token") } 
            }).then(() => queryClient.invalidateQueries(["notifications"]))}
          >
            Mark all as read
          </Button>
        </div>

        <div className="flex gap-2 mb-6">
          <Button size="sm" radius="full" color={filter === "all" ? "primary" : "default"} variant={filter === "all" ? "solid" : "flat"} onPress={() => setFilter("all")}>
            All ({allNotifs.length})
          </Button>
          <Button size="sm" radius="full" color={filter === "unread" ? "primary" : "default"} variant={filter === "unread" ? "solid" : "flat"} onPress={() => setFilter("unread")}>
            Unread ({unreadCount})
          </Button>
        </div>

        <div className="space-y-3">
          {displayed.length > 0 ? (
            displayed.map((n) => (
              <div key={n._id} className={`flex items-start gap-4 p-4 rounded-2xl transition-all border ${!n.isRead ? "bg-blue-50/40 border-blue-100" : "bg-white border-transparent hover:bg-gray-50"}`}>
                <Avatar src={n.actor?.photo} size="md" isBordered className="bg-white" />
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    <span className="font-bold text-blue-900">{n.actor?.name}</span> 
                    {" "}{getNotificationText(n.type)}
                  </p>
                  
                  {/* عرض محتوى الكومنت أو البوست لو موجود */}
                  {n.entity?.body && (
                    <p className="text-[12px] text-gray-500 mt-2 bg-gray-50 p-2 rounded-lg border border-gray-100 italic">
                       "{n.entity.body}"
                    </p>
                  )}

                  {!n.isRead && (
                    <Button size="sm" variant="light" color="primary" className="h-7 text-[11px] font-bold mt-2 px-0" onPress={() => markAsRead(n._id)}>
                      Mark as read
                    </Button>
                  )}
                </div>
                <span className="text-[10px] text-gray-400 mt-1 uppercase font-bold">
                  {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))
          ) : (
            <div className="py-20 text-center text-gray-400">
               <BellOff size={40} className="mx-auto mb-2 opacity-20" />
               <p className="font-bold">No notifications to show</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
import { Card, Button, Avatar, Spinner } from "@heroui/react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom"; // تأكدي إن الحرف L كابيتال

export default function SuggestedFriends() {
  const queryClient = useQueryClient();

  // 1. جلب الاقتراحات من الـ API
  const { data, isLoading } = useQuery({
    queryKey: ["suggestions"],
    queryFn: () =>
      axios.get("https://route-posts.routemisr.com/users/suggestions?limit=10", {
        headers: { token: localStorage.getItem("token") },
      }),
  });

  // 2. ميوتيشن الفولو
  const { mutate: followUser, variables: activeId, isPending } = useMutation({
    mutationFn: (userId) =>
      axios.put(
        `https://route-posts.routemisr.com/users/${userId}/follow`, 
        {}, 
        { headers: { token: localStorage.getItem("token") } }
      ),
    onSuccess: () => {
      toast.success("Followed! 🎉");
      // تحديث البيانات في كل الصفحات المفتوحة
      queryClient.invalidateQueries({ queryKey: ["userProfile"] });
      queryClient.invalidateQueries({ queryKey: ["suggestions"] });
    },
    onError: () => {
      toast.error("Failed to follow");
    },
  });

  const suggestedUsers = data?.data?.data?.suggestions || [];

  return (
    <Card className="p-4 border-none shadow-sm bg-white flex flex-col gap-4">
      <div className="flex justify-between items-center px-1">
        <h3 className="font-bold text-gray-800 text-sm">Suggested Friends</h3>
        <span className="text-[10px] bg-gray-100 px-2 py-0.5 rounded-full text-gray-500 font-bold">
          {suggestedUsers.length}
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {isLoading && <Spinner size="sm" className="py-4" />}
        
        {suggestedUsers.map((user) => (
          <div key={user._id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-xl transition-all group">
            
            {/* الجزء الخاص بالصورة والاسم - مغلف بـ Link عشان يفتح البروفايل */}
            <Link 
              to={`/profile/${user._id}`} 
              className="flex gap-3 items-center overflow-hidden cursor-pointer"
            >
              <Avatar 
                src={user.photo} 
                size="md" 
                isBordered 
                color="primary" 
                className="w-10 h-10 min-w-[40px]" 
              />
              <div className="flex flex-col overflow-hidden">
                <span className="text-[13px] font-bold text-gray-900 truncate w-28 group-hover:text-blue-600 transition-colors">
                  {user.name}
                </span>
                <span className="text-[10px] text-gray-400">Suggested for you</span>
              </div>
            </Link>

            {/* زرار الفولو */}
            <Button
              size="sm"
              color="primary"
              variant="flat"
              className="h-8 px-4 font-bold text-[11px] min-w-[85px] rounded-lg"
              onPress={() => followUser(user._id)}
              isLoading={isPending && activeId === user._id}
            >
              {isPending && activeId === user._id ? "..." : "Follow"}
            </Button>

          </div>
        ))}

        {suggestedUsers.length === 0 && !isLoading && (
          <p className="text-center text-gray-400 text-xs py-4">No suggestions found</p>
        )}
      </div>

      <Button variant="light" size="sm" className="text-gray-500 font-bold text-xs mt-2">
        View more
      </Button>
    </Card>
  );
}
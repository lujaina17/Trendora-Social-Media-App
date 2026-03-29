import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Button, Avatar } from "@heroui/react";
import { MoreHorizontal, Bookmark, Trash2, Edit, BookmarkX } from "lucide-react"; 
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function PostHeader({ post, onDelete, onEdit, onUnsave }) {
  const [isSaved, setIsSaved] = useState(false);
  const token = localStorage.getItem('token');
  
  // فك التوكن لمعرفة الـ ID الخاص بي (صاحب الحساب الحالي)
  let myId = null;
  if (token) {
    try {
      const decoded = JSON.parse(atob(token.split('.')[1]));
      myId = decoded.id || decoded.user || decoded._id;
    } catch (e) { console.error("Token Decode Error:", e); }
  }

  // التأكد من حالة حفظ البوست من الـ LocalStorage
  useEffect(() => {
    const savedPosts = JSON.parse(localStorage.getItem("savedPosts") || "[]");
    setIsSaved(savedPosts.some(p => p._id === post._id));
  }, [post._id]);

  const handleToggleSave = () => {
    let savedPosts = JSON.parse(localStorage.getItem("savedPosts") || "[]");
    if (isSaved) {
      savedPosts = savedPosts.filter(p => p._id !== post._id);
      localStorage.setItem("savedPosts", JSON.stringify(savedPosts));
      setIsSaved(false);
      if (onUnsave) onUnsave(); 
    } else {
      localStorage.setItem("savedPosts", JSON.stringify([...savedPosts, post]));
      setIsSaved(true);
    }
  };

  // --- أهم جزء: الحماية من الـ undefined ---
  // لو الـ post.user مش موجود، بنعرض شكل افتراضي عشان الصفحة متبوظش
  if (!post?.user?._id) {
    return (
      <div className="w-full h-16 flex items-center px-4 text-gray-400 text-xs italic">
        User information unavailable
      </div>
    );
  }

  return (
    <div className="w-full h-16 flex items-center justify-between px-2">
      <div className="flex items-center">
        
        {/* اللينك لبروفايل المستخدم - تأكدي أن "profile" بسمول في App.jsx */}
        <Link to={`/profile/${post.user._id}`} className="flex items-center group">
          <Avatar 
            className="w-10 h-10 mr-3 cursor-pointer border-2 border-transparent group-hover:border-primary transition-all" 
            src={post.user.photo} 
            isBordered
            color="primary"
          />
          <div>
            <h3 className="text-sm font-bold text-gray-800 group-hover:text-blue-600 transition-colors cursor-pointer">
              {post.user.name}
            </h3>
            <p className="text-[10px] text-gray-400">
              {post.createdAt ? new Date(post.createdAt).toLocaleString() : "Just now"}
            </p>
          </div>
        </Link>
      </div>

      <Dropdown placement="bottom-end">
        <DropdownTrigger>
          <Button isIconOnly variant="light" size="sm" className="text-gray-400 hover:bg-gray-100 rounded-full">
             <MoreHorizontal size={20} />
          </Button>
        </DropdownTrigger>
        <DropdownMenu aria-label="Post Actions" variant="flat">
          <DropdownItem 
            key="save-toggle" 
            startContent={isSaved ? <BookmarkX size={16} /> : <Bookmark size={16} />}
            onPress={handleToggleSave}
            className={isSaved ? "text-orange-500 font-medium" : "text-gray-700"}
          >
            {isSaved ? "Unsave Post" : "Save Post"}
          </DropdownItem>

          {/* تظهر خيارات التعديل والمسح فقط لو أنا صاحب البوست */}
          {post.user._id === myId && (
            <DropdownItem 
                key="edit" 
                startContent={<Edit size={16} />} 
                onPress={() => onEdit(post)}
                className="text-blue-600"
            >
               Edit Post
            </DropdownItem>
          )}

          {post.user._id === myId && (
            <DropdownItem 
              key="delete" 
              color="danger" 
              className="text-danger" 
              startContent={<Trash2 size={16} />}
              onPress={() => onDelete()}
            >
              Delete Post
            </DropdownItem>
          )}
        </DropdownMenu>
      </Dropdown>
    </div>
  );
}
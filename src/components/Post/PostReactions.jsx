import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { ThumbsUp, MessageSquare, Share2 } from "lucide-react";
import toast from "react-hot-toast";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { 
    Modal, 
    ModalContent, 
    ModalHeader, 
    ModalBody, 
    ModalFooter, 
    Button, 
    useDisclosure, 
    Textarea 
} from "@heroui/react";

export default function PostReactions({ post, onCommentClick }) {
    const queryClient = useQueryClient();
    const { userData } = useContext(AuthContext);
    const { isOpen, onOpen, onOpenChange } = useDisclosure();
    const [shareComment, setShareComment] = useState("");

    // تحديد هل أنا عامل لايك للبوست ده ولا لأ
    const isLiked = post?.likes?.some(like => (like._id === userData?._id || like === userData?._id));

    // --- 1. لايك صاروخي (Optimistic Update) ---
    const { mutate: toggleLike } = useMutation({
        mutationFn: () => axios.put(`https://route-posts.routemisr.com/posts/${post._id}/like`, {}, {
            headers: { token: localStorage.getItem('token') }
        }),
        onMutate: async () => {
            await queryClient.cancelQueries(['hamada']);
            const previousPosts = queryClient.getQueryData(['hamada']);

            queryClient.setQueryData(['hamada'], (old) => {
                if (!old?.data?.data?.posts) return old;
                return {
                    ...old,
                    data: { ...old.data, data: { ...old.data.data, 
                        posts: old.data.data.posts.map(p => p._id === post._id ? 
                            { ...p, 
                              likesCount: isLiked ? p.likesCount - 1 : p.likesCount + 1, 
                              likes: isLiked ? p.likes.filter(l => l._id !== userData?._id) : [...p.likes, { _id: userData?._id }] 
                            } : p)
                    }}
                };
            });
            return { previousPosts };
        },
        onError: (err, newV, context) => queryClient.setQueryData(['hamada'], context.previousPosts),
        onSettled: () => queryClient.invalidateQueries(['hamada'])
    });

    // --- 2. ميوتيشن الشير (باستخدام الـ API اللي بعتيه) ---
    const { mutate: handleShare, isPending: isSharing } = useMutation({
        mutationFn: (content) => {
            // حل مشكلة الشير الفاضي: لو مكتبش حاجة بنبعت جملة بسيطة
            const bodyContent = content.trim() === "" ? "Shared this post" : content;
            return axios.post(
                `https://route-posts.routemisr.com/posts/${post._id}/share`, 
                { body: bodyContent }, 
                { headers: { token: localStorage.getItem('token') } }
            );
        },
        onSuccess: () => {
            toast.success("Post shared successfully!");
            queryClient.invalidateQueries(['hamada']);
            onOpenChange(false);
            setShareComment("");
        },
        onError: (error) => {
            toast.error(error.response?.data?.message || "Failed to share");
        }
    });

    return (
        <>
            <div className="grid grid-cols-3 border-y border-gray-100 py-1 w-full my-3">
                {/* زرار اللايك */}
                <button onClick={() => toggleLike()} className={`flex justify-center items-center gap-2 py-2 rounded-lg transition-all active:scale-90 ${isLiked ? 'text-blue-600' : 'text-gray-600'}`}>
                    <ThumbsUp size={20} fill={isLiked ? "currentColor" : "none"} />
                    <span className="font-semibold text-sm">Like {post?.likesCount > 0 && `(${post.likesCount})`}</span>
                </button>

                {/* زرار الكومنت */}
                <button onClick={onCommentClick} className="flex justify-center items-center gap-2 py-2 rounded-lg hover:bg-gray-50 text-gray-600">
                    <MessageSquare size={20} />
                    <span className="font-semibold text-sm">Comment</span>
                </button>

                {/* زرار الشير */}
                <button onClick={onOpen} className="flex justify-center items-center gap-2 py-2 rounded-lg hover:bg-gray-50 text-gray-600">
                    <Share2 size={20} />
                    <span className="font-semibold text-sm">Share</span>
                </button>
            </div>

            {/* مودال الشير - Facebook Style */}
            <Modal isOpen={isOpen} onOpenChange={onOpenChange} backdrop="blur">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="border-b">Share Post</ModalHeader>
                            <ModalBody className="py-4">
                                <div className="flex items-center gap-3 mb-3">
                                    <img src={userData?.photo} className="w-10 h-10 rounded-full object-cover border" alt="user" />
                                    <span className="font-bold text-sm">{userData?.name}</span>
                                </div>
                                <Textarea
                                    variant="flat"
                                    placeholder="What's on your mind?"
                                    value={shareComment}
                                    onChange={(e) => setShareComment(e.target.value)}
                                    className="text-lg"
                                />
                                {/* معاينة البوست اللي هيتشير */}
                                <div className="mt-3 p-3 border-l-4 border-gray-300 bg-gray-50 rounded-r-lg">
                                    <p className="text-xs font-bold text-gray-400 uppercase mb-1">{post.user?.name}'s post</p>
                                    <p className="text-sm text-gray-600 line-clamp-2">{post.body}</p>
                                </div>
                            </ModalBody>
                            <ModalFooter className="border-t">
                                <Button variant="light" onPress={onClose}>Cancel</Button>
                                <Button 
                                    color="primary" 
                                    isLoading={isSharing}
                                    onClick={() => handleShare(shareComment)}
                                >
                                    Share Now
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>
        </>
    );
}
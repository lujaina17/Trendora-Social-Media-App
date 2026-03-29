import { Button } from "@heroui/button";
import { Textarea } from "@heroui/input";
import { Avatar } from "@heroui/avatar"; 
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useState, useContext } from "react"; // ضفنا useContext
import { AuthContext } from "../../context/AuthContext"; // ربطنا بالـ Context
import toast from "react-hot-toast";
import { Image, Smile, SendHorizonal, Globe2, X } from "lucide-react"; 

export default function AddEditPost() {
    const [postContent, setPostContent] = useState('');
    const [postImage, setPostImage] = useState('');
    const [imgPreview, setImgPreview] = useState('');
    
    const queryClient = useQueryClient();
    
    // نستخدم نفس الداتا اللي في الـ Navbar
    const { userData } = useContext(AuthContext);

    const userName = userData?.name || "User";
    const userPhoto = userData?.photo || "";

    function handleUploadImage(e) {
        const file = e.target.files[0];
        if (file) {
            setPostImage(file);
            setImgPreview(URL.createObjectURL(file));
        }
    }

    const { mutate, isPending } = useMutation({
        mutationFn: () => {
            const formData = new FormData();
            if (postImage) formData.append('image', postImage);
            if (postContent) formData.append('body', postContent);
            return axios.post('https://route-posts.routemisr.com/posts', formData, {
                headers: { token: localStorage.getItem('token') }
            });
        },
        onSuccess: () => {
            toast.success("Post shared!");
            queryClient.invalidateQueries(['hamada']);
            setPostContent('');
            setPostImage('');
            setImgPreview('');
        },
        onError: () => toast.error("Error adding post")
    });

    return (
        <div className="w-full bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-6">
            <div className="flex items-center gap-3 mb-4">
                <Avatar 
                    src={userPhoto} 
                    name={userName}
                    className="w-11 h-11 border-1 border-blue-50"
                    isBordered
                />
                <div className="flex flex-col">
                    <span className="font-bold text-gray-800 text-[15px]">{userName}</span>
                    <div className="flex items-center gap-1 bg-gray-100 px-2 py-0.5 rounded-md w-fit mt-1">
                        <Globe2 size={12} className="text-gray-600" />
                        <span className="text-[12px] font-bold text-gray-600">Public</span>
                    </div>
                </div>
            </div>

            <Textarea className="bg-gray-50 border-1 border-gray-100 rounded-xl p-2"
                placeholder={`What's on your mind, ${userName.split(' ')[0]}?`}
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                variant="flat"
                classNames={{
                    input: "text-[18px] placeholder:text-gray-400 min-h-[100px]",
                    inputWrapper: "bg-transparent border-none shadow-none p-0 group-data-[focus=true]:bg-transparent",
                }}
            />

            {imgPreview && (
                <div className="relative mt-4 mb-2">
                    <img src={imgPreview} className="w-full max-h-[400px] object-cover rounded-xl border" alt="preview" />
                    <Button isIconOnly size="sm" className="absolute top-3 right-3 bg-white/90 rounded-full" onPress={() => {setImgPreview(''); setPostImage('');}}>
                        <X size={16} />
                    </Button>
                </div>
            )}

            <hr className="my-4 border-gray-50" />

            <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                    <label className="flex items-center gap-2 cursor-pointer px-4 py-2 hover:bg-gray-50 rounded-xl transition-colors">
                        <Image size={22} className="text-emerald-500" />
                        <span className="text-[14px] font-semibold text-gray-500">Photo/video</span>
                        <input onChange={handleUploadImage} hidden type="file" accept="image/*" />
                    </label>
                </div>

                <Button 
                    onPress={mutate}
                    isLoading={isPending}
                    isDisabled={!postContent.trim() && !postImage}
                    className="bg-[#1b74e4] text-white font-bold px-10 rounded-lg"
                >
                    Post
                </Button>
            </div>
        </div>
    );
}
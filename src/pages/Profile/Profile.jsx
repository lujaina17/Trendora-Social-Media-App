import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../context/AuthContext";
import PostCard from "../../components/Post/PostCard";
import Loader from "../../components/Loader/Loader";
import { Card, Tabs, Tab, Spinner } from "@heroui/react";
import { Mail, Calendar, UserCheck, Bookmark, Layout, Camera, Image as ImageIcon } from "lucide-react";
import toast from "react-hot-toast";

export default function Profile() {
  const { userData } = useContext(AuthContext);
  const queryClient = useQueryClient();
  const [savedPosts, setSavedPosts] = useState([]);
  const token = localStorage.getItem("token");

  // 1. جلب بيانات البروفايل (Followers, Following, Info)
  const { data: profileInfo, isLoading: profileLoading } = useQuery({
    queryKey: ["profile-data"],
    queryFn: () => axios.get("https://route-posts.routemisr.com/users/profile-data", {
      headers: { token },
    }),
  });

  // 2. جلب بوستات المستخدم الشخصية
  const { data: postsData, isLoading: postsLoading, refetch } = useQuery({
    queryKey: ["mySpecificPosts", userData?._id],
    queryFn: () => axios.get(`https://route-posts.routemisr.com/users/${userData?._id}/posts`, {
      headers: { token },
    }),
    enabled: !!userData?._id,
  });

  // 3. ميوتيشن تحديث الصور (Profile & Cover)
  const { mutate: uploadImage, isPending: isUploading } = useMutation({
    mutationFn: ({ file, type }) => {
      const formData = new FormData();
      formData.append(type, file); // type هيكون 'photo' أو 'cover'
      const endpoint = type === 'photo' ? 'upload-photo' : 'upload-cover';
      return axios.put(`https://route-posts.routemisr.com/users/${endpoint}`, formData, {
        headers: { token }
      });
    },
    onSuccess: () => {
      toast.success("Image updated successfully! ✨");
      queryClient.invalidateQueries(["profile-data"]);
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Upload failed");
    }
  });

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      uploadImage({ file, type });
    }
  };

  const getSavedData = () => {
    const data = JSON.parse(localStorage.getItem("savedPosts") || "[]");
    setSavedPosts(data);
  };

  useEffect(() => {
    getSavedData();
  }, []);

  if (profileLoading || postsLoading) return <Loader />;

  const user = profileInfo?.data?.user || userData;
  const myPosts = postsData?.data?.data?.posts || [];

  return (
    <div className="bg-[#f0f2f5] min-h-screen pb-10 font-sans">
      <div className="max-w-[1150px] mx-auto pt-6 px-4">
        
        <Card className="rounded-[25px] overflow-hidden shadow-md border-none bg-white">
          {/* Cover Area */}
          <div className="h-50 md:h-64 bg-[#1c2331] relative group">
            {user?.cover ? (
              <img src={user.cover} className="w-full h-full object-cover" alt="cover" />
            ) : (
              <div className="w-full h-full bg-gradient-to-r from-slate-800 to-slate-900"></div>
            )}
            
            {/* زرار تغيير الكفر */}
            <label className="absolute bottom-4 right-4 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white px-4 py-2 rounded-xl cursor-pointer transition-all flex items-center gap-2 border border-white/30 opacity-0 group-hover:opacity-100">
              <ImageIcon size={18} />
              <span className="text-sm font-bold">Edit Cover</span>
              <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 'cover')} />
            </label>
          </div>

          <div className="px-10 pb-10">
            {/* Profile Photo Area */}
            <div className="flex flex-col md:flex-row items-center md:items-end gap-4 -mt-12 mb-6">
              <div className="relative group cursor-pointer">
                <img 
                  src={user?.photo} 
                  className={`w-36 h-36 md:w-44 md:h-44 rounded-full border-[6px] border-white shadow-xl object-cover bg-white transition-all ${isUploading ? 'brightness-50' : ''}`} 
                  alt="profile"
                />
                {/* Overlay Upload */}
                <label className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                  {isUploading ? <Spinner color="white" size="sm" /> : <Camera className="text-white" size={32} />}
                  <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 'photo')} disabled={isUploading} />
                </label>
              </div>
              
              <div className="flex-1 text-center md:text-start mb-2">
                <h1 className="text-3xl font-black text-gray-900 mb-1">{user?.name}</h1>
                <p className="text-gray-400 font-bold text-lg">@{user?.name?.toLowerCase().replace(/\s/g, "")}</p>
                <div className="mt-3 inline-flex items-center gap-2 bg-blue-50 text-blue-800 px-5 py-1.5 rounded-full text-sm font-black border border-blue-100">
                   <UserCheck size={18} /> Trendora member
                </div>
              </div>

              {/* Stats Stats */}
              <div className="flex gap-4">
                <div className="bg-[#f8f9fb] border border-gray-100 rounded-[20px] px-8 py-4 text-center min-w-[130px] shadow-sm">
                  <p className="text-3xl font-black text-blue-800 leading-none">{user?.followers?.length || 0}</p>
                  <p className="text-[11px] font-black text-blue-700 uppercase mt-2 tracking-widest">Followers</p>
                </div>
                <div className="bg-[#f8f9fb] border border-gray-100 rounded-[20px] px-8 py-4 text-center min-w-[130px] shadow-sm">
                  <p className="text-3xl font-black text-blue-800 leading-none">{user?.following?.length || 0}</p>
                  <p className="text-[11px] font-black text-blue-700 uppercase mt-2 tracking-widest">Following</p>
                </div>
              </div>
            </div>

            <hr className="mb-10 opacity-50" />

            {/* About & Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-6 text-start bg-gray-50 p-6 rounded-3xl border border-gray-100">
                <h3 className="text-xl text-blue-900 font-black mb-5">About</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-gray-600 font-bold">
                    <div className="p-2.5 bg-white rounded-xl text-blue-600 shadow-sm"><Mail size={20} /></div>
                    <span>{user?.email}</span>
                  </div>
                  <div className="flex items-center gap-4 text-gray-600 font-bold">
                    <div className="p-2.5 bg-white rounded-xl text-blue-600 shadow-sm"><Calendar size={20} /></div>
                    <span>Joined Trendora March 2026</span>
                  </div>
                </div>
              </div>

              <div className="md:col-span-6 grid grid-cols-2 gap-4">
                <div className="bg-blue-600 p-6 rounded-[28px] text-start shadow-lg shadow-blue-200 relative overflow-hidden group">
                   <p className="text-xs font-black text-blue-100 uppercase mb-2 relative z-10">My Posts</p>
                   <p className="text-4xl font-black text-white relative z-10">{myPosts.length}</p>
                   <Layout className="absolute -right-4 -bottom-4 w-24 h-24 text-white opacity-10 group-hover:scale-110 transition-transform" />
                </div>
                <div className="bg-white p-6 rounded-[28px] text-start border-2 border-gray-50 shadow-sm relative overflow-hidden group">
                   <p className="text-xs font-black text-gray-400 uppercase mb-2 relative z-10">Saved</p>
                   <p className="text-4xl font-black text-gray-800 relative z-10">{savedPosts.length}</p>
                   <Bookmark className="absolute -right-4 -bottom-4 w-24 h-24 text-gray-100 group-hover:scale-110 transition-transform" />
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Tabs Section */}
        <div className="mt-10">
           <Tabs 
              variant="underlined" 
              classNames={{
                 tabList: "gap-8",
                 cursor: "w-full bg-blue-600 h-1 rounded-full",
                 tab: "max-w-fit px-0 h-12",
                 tabContent: "group-data-[selected=true]:text-blue-600 font-black text-gray-400 text-lg"
              }}
           >
              <Tab key="my-posts" title="My Timeline">
                <div className="mt-8 space-y-6 max-w-[800px] mx-auto">
                  {myPosts.length > 0 ? (
                    myPosts.map(p => <PostCard key={p._id} post={p} from="profile" callBack={refetch} />)
                  ) : (
                    <div className="bg-white p-20 rounded-[30px] text-center border-2 border-dashed border-gray-200">
                        <p className="text-xl font-bold text-gray-300">No posts shared yet</p>
                    </div>
                  )}
                </div>
              </Tab>
              
              <Tab key="saved" title="Saved Posts">
                <div className="mt-8 space-y-6 max-w-[800px] mx-auto">
                  {savedPosts.length > 0 ? (
                    savedPosts.map(p => <PostCard key={p._id} post={p} from="saved" callBack={getSavedData} />)
                  ) : (
                    <div className="bg-white p-20 rounded-[30px] text-center border-2 border-dashed border-gray-200">
                        <p className="text-xl font-bold text-gray-300">Your bookmarks are empty</p>
                    </div>
                  )}
                </div>
              </Tab>
           </Tabs>
        </div>
      </div>
    </div>
  );
}
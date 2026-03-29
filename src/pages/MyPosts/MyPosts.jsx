import axios from "axios";
import PostCard from "../../components/Post/PostCard";
import { useQuery } from "@tanstack/react-query";
import SkeletonComponent from "../../components/Skelton/Skeleton";
import Sidebar from "../../components/Sidebar/Sidebar";
import SuggestedFriends from "../../components/Sidebar/SuggestedFriends";

export default function MyPosts() {
    const token = localStorage.getItem('token');
    let myId = null;

    if (token) {
        try {
            const decoded = JSON.parse(atob(token.split('.')[1]));
            myId = decoded.user || decoded.id || decoded._id;
        } catch (e) { console.error(e); }
    }

    const { data, isLoading, refetch } = useQuery({
        queryKey: ['mySpecificPosts', myId],
        queryFn: () => axios.get(`https://route-posts.routemisr.com/users/${myId}/posts`, {
            headers: { token: localStorage.getItem('token') }
        }),
        enabled: !!myId,
    });

    if (isLoading) return <SkeletonComponent />;

    // السطر اللي فيه اللغز كله:
    const myPosts = data?.data?.data?.posts || [];

    return (
        <div className="bg-[#f0f2f5] min-h-screen py-6 px-4">
            <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-6">
                <div className="hidden lg:block lg:col-span-3">
                    <Sidebar />
                </div>

                <div className="col-span-12 lg:col-span-6 space-y-6">
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
                        <h2 className="text-2xl font-black text-gray-800">My Posts</h2>
                        <span className="bg-blue-50 text-blue-600 px-4 py-2 rounded-xl text-sm font-bold border border-blue-100">
                            {myPosts.length} Posts
                        </span>
                    </div>
                    
                    {myPosts.length > 0 ? (
                        myPosts.map((post) => (
                            <PostCard key={post._id} post={post} from='profile' callBack={refetch} />
                        ))
                    ) : (
                        <div className="bg-white p-20 rounded-3xl text-center shadow-sm border-2 border-dashed border-gray-100">
                           <h3 className="text-xl font-bold text-gray-700">No Posts Found</h3>
                        </div>
                    )}
                </div>
                <div className="hidden lg:block lg:col-span-3">
                    <SuggestedFriends />
                </div>
            </div>
        </div>
    );
}

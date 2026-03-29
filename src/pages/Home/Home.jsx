import axios from "axios";
import PostCard from "../../components/Post/PostCard";
import AddEditPost from "../../components/Post/AddEditPost";
import { useQuery } from "@tanstack/react-query";
import SkeletonComponent from "../../components/Skelton/Skeleton";
import Sidebar from "../../components/Sidebar/Sidebar"; 
import SuggestedFriends from "../../components/Sidebar/SuggestedFriends";

export default function Home() {

    
    function getAllPosts() {
        return axios.get('https://route-posts.routemisr.com/posts', {
            params: { limit: 50, page: 1 },
            headers: { token: localStorage.getItem('token') }
        });
    }

    
    const { data, isLoading, refetch } = useQuery({
        queryKey: ['hamada'],
        queryFn: getAllPosts,
    });

    if (isLoading) return <SkeletonComponent />;

    
    const allPosts = data?.data?.data?.posts || [];

    return (
        <div className="bg-[#f0f2f5] min-h-screen py-6 px-4">
            <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-6">
                
                
                <div className="hidden lg:block lg:col-span-2">
                    <div className="sticky top-20">
                         <Sidebar />
                    </div>
                </div>

               
                <div className="col-span-12 md:col-span-8 lg:col-span-7 space-y-6">
                    
                    
                    <AddEditPost getAllPosts={refetch} />
                    
                    <div className="flex flex-col gap-6">
                        {allPosts.map((post) => (
                            <PostCard 
                                key={post._id} 
                                post={post} 
                                from='home' 
                                callBack={refetch} 
                            />
                        ))}
                    </div>
                </div>

                
                <div className="hidden md:block md:col-span-4 lg:col-span-3">
                    <div className="sticky top-20">
                        <SuggestedFriends />
                    </div>
                </div>

            </div>
        </div>
    );
}
import { useParams } from "react-router-dom";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import axios from "axios";

import { Avatar, Card, Spinner, Button } from "@heroui/react";

import PostCard from "../../components/Post/PostCard";

import toast from "react-hot-toast";



export default function UserProfile() {

  const { userId } = useParams();

  const queryClient = useQueryClient();

  const token = localStorage.getItem("token");



  // 1. جلب بيانات البروفايل (الاسم، الصورة، الكفر)

  const { data: profileRes, isLoading: profileLoading } = useQuery({

    queryKey: ["userProfile", userId],

    queryFn: () => axios.get(`https://route-posts.routemisr.com/users/${userId}/profile`, {

      headers: { token }

    }),

    enabled: !!userId,

  });



  // 2. جلب البوستات (المسار اللي جاب 8 بوستات في الكونسول)

  const { data: postsRes, isLoading: postsLoading } = useQuery({

    queryKey: ["userPosts", userId],

    queryFn: () => axios.get(`https://route-posts.routemisr.com/users/${userId}/posts`, {

      headers: { token }

    }),

    enabled: !!userId,

  });



  // استخراج البيانات بناءً على الـ Console Log بتاعك بالظبط

  const user = profileRes?.data?.data?.user;

  const isFollowing = profileRes?.data?.data?.isFollowing;

 

  // السطر ده هو اللي كان ناقصه ".data" زيادة عشان يوصل للـ 8 بوستات

  const userPosts = postsRes?.data?.data?.posts || [];



  // ميوتيشن الفولو

  const { mutate: followUser, isPending } = useMutation({

    mutationFn: (id) => axios.put(`https://route-posts.routemisr.com/users/${id}/follow`, {}, {

      headers: { token }

    }),

    onSuccess: () => {

      toast.success("Updated Successfully! ✨");

      queryClient.invalidateQueries(["userProfile", userId]);

    }

  });



  if (profileLoading) return <div className="flex justify-center p-20"><Spinner size="lg" label="Loading Profile..." /></div>;

  if (!user) return <div className="text-center p-20 text-red-500 font-bold">User Not Found</div>;



  return (

    <div className="bg-[#f0f2f5] min-h-screen pb-10">

      <div className="bg-white shadow-sm border-b">

        <div className="max-w-[1000px] mx-auto relative">

         

          {/* الكفر */}

          <div className="h-[200px] md:h-[350px] overflow-hidden rounded-b-xl bg-gradient-to-b from-gray-100 to-gray-200">

            {user.cover ? (

              <img src={user.cover} className="w-full h-full object-cover" alt="cover" />

            ) : (

              <div className="w-full h-full bg-gray-200"></div>

            )}

          </div>



          {/* بيانات اليوزر (Avatar, Name, Follow Button) */}

          <div className="px-6 pb-6 flex flex-col md:flex-row items-center md:items-end justify-between -mt-16 md:-mt-20 relative z-10">

            <div className="flex flex-col md:flex-row items-center md:items-end gap-5">

              <Avatar

                src={user.photo}

                className="w-32 h-32 md:w-44 md:h-44 border-4 border-white shadow-md bg-white"

              />

              <div className="text-center md:text-start mb-2">

                <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>

                <p className="text-gray-500 font-medium">@{user.username || "user"}</p>

                <div className="flex gap-4 mt-2 justify-center md:justify-start">

                  <span className="text-xs text-gray-600 font-bold">{user.followersCount || 0} <span className="font-normal text-gray-400">Followers</span></span>

                  <span className="text-xs text-gray-600 font-bold">{user.followingCount || 0} <span className="font-normal text-gray-400">Following</span></span>

                </div>

              </div>

            </div>



            <div className="mt-4 md:mb-4">

              <Button

                color={isFollowing ? "default" : "primary"}

                variant={isFollowing ? "flat" : "solid"}

                className="font-bold px-8 rounded-full shadow-sm"

                isLoading={isPending}

                onPress={() => followUser(userId)}

              >

                {isFollowing ? "Following" : "Follow"}

              </Button>

            </div>

          </div>

        </div>

      </div>

     

      {/* عرض البوستات الـ 8 */}

      <div className="max-w-[700px] mx-auto mt-8 px-4">

        <div className="flex items-center justify-between mb-4">

          <h3 className="text-lg font-bold text-gray-700">Posts</h3>

          <span className="text-xs bg-gray-200 text-gray-500 px-2 py-1 rounded-md font-bold">

            {userPosts.length}

          </span>

        </div>



        <div className="space-y-6">

          {postsLoading ? (

            <div className="flex justify-center py-10"><Spinner size="md" color="primary" /></div>

          ) : userPosts.length > 0 ? (

            userPosts.map((post) => (

              /* بنبعت بيانات اليوزر للـ PostCard عشان يظهر الاسم والصورة في الهيدر */

              <PostCard key={post._id} post={{ ...post, user }} />

            ))

          ) : (

            <Card className="p-16 text-center shadow-sm border-none bg-white">

              <p className="text-gray-400 font-bold">This user hasn't posted anything yet.</p>

            </Card>

          )}

        </div>

      </div>

    </div>

  );

} 
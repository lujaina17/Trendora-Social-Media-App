import { useState, useEffect } from "react";

import PostCard from "../../components/Post/PostCard";

import Sidebar from "../../components/Sidebar/Sidebar";



export default function SavedPosts() {

  const [savedPosts, setSavedPosts] = useState([]);



  // دالة لتحديث الـ state من الـ localStorage

  const getSavedData = () => {

    const data = JSON.parse(localStorage.getItem("savedPosts") || "[]");

    setSavedPosts(data);

  };



  useEffect(() => {

    getSavedData();

  }, []);



  return (

    <div className="bg-[#f0f2f5] min-h-screen py-6 px-4">

      <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-6">

       

        <div className="hidden lg:block lg:col-span-3">

          <Sidebar />

        </div>



        <div className="col-span-12 lg:col-span-6 space-y-6">

          <div className="flex justify-between items-center mb-4">

             <h2 className="text-2xl font-bold text-gray-800">Saved Posts</h2>

             <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-bold">

                {savedPosts.length} Posts

             </span>

          </div>

         

          {savedPosts.length > 0 ? (

            savedPosts.map((post) => (

              <PostCard

                key={post._id || post.id}

                post={post}

                from="saved"

                callBack={getSavedData} // بعتنا الدالة هنا عشان لما يعمل Unsave نناديها

              />

            ))

          ) : (

            <div className="bg-white p-20 rounded-3xl text-center shadow-sm border-2 border-dashed border-gray-100">

               <h3 className="text-xl font-bold text-gray-700">No saved posts yet.</h3>

               <p className="text-gray-400 mt-2">Posts you save will appear here.</p>

            </div>

          )}

        </div>

      </div>

    </div>

  );

}
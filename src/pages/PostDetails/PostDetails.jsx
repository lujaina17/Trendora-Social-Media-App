import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import PostCard from "../../components/Post/PostCard";
import Loader from "../../components/Loader/Loader";

export default function PostDetails() {
    const { postId } = useParams()
    const [postDetails, setPostDetails] = useState(null)
    const [isLoading, setIsLoading] = useState(true) // حالة تحميل إضافية

    function getPostDetails() {
        setIsLoading(true);
        axios.get(`https://route-posts.routemisr.com/posts/${postId}`, {
            headers: {
                // جربي الـ Header ده الأول، لو منفعش هنغيره لـ Authorization
                "token": localStorage.getItem('token')
            }
        }).then((res) => {
            console.log("Full API Response:", res.data); 

            // التعديل الجوهري هنا:
            if (res.data && res.data.data && res.data.data.post) {
                // بنسيف الـ post نفسه عشان الـ PostCard يشوفه
                // وبنأكد إن الـ id موجود عشان الكومنتات تشتغل
                const postData = res.data.data.post;
                setPostDetails({ ...postData, id: postData._id || postData.id }); 
            } else {
                console.error("Path not found! Check res.data.data.post");
            }
        }).catch((err) => {
            console.error("API Error Details:", err.response);
        }).finally(() => {
            setIsLoading(false);
        });
    }

    useEffect(() => {
        if (postId) getPostDetails();
    }, [postId])

    useEffect(() => {
        if (postDetails) document.title = `Details | ${postDetails?.user?.name || 'Post'}`
    }, [postDetails])

    return (
        <div className="container mx-auto py-5">
            {/* لو لسه بيحمل أو الداتا مجاتش، اظهر اللودر */}
            {isLoading || !postDetails ? (
                <Loader />
            ) : (
                <PostCard 
                    callBack={getPostDetails} 
                    from='details' 
                    post={postDetails} 
                />
            )}
        </div>
    )
}
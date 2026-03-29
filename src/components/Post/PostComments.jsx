import { Button } from '@heroui/button'
import placeholder from './../../assets/images/avatar.png'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Input } from '@heroui/input'
import axios from 'axios'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import toast from "react-hot-toast";

export default function PostComments({ post, from, callBack, show, setShow }) {
    const [visibleComments, setVisibleComments] = useState([]);
    const [commentBody, setCommentBody] = useState('');
    const queryClient = useQueryClient();

    
    function addComment() {
        const postId = post?.id || post?._id;
        return axios.post(`https://route-posts.routemisr.com/posts/${postId}/comments`, 
            { content: commentBody }, 
            { headers: { token: localStorage.getItem('token') } }
        );
    }

    const { mutate: addCommentMutation, isPending: isAdding } = useMutation({
        mutationFn: addComment,
        onSuccess: () => {
            setCommentBody('');
            setShow(false); 
            queryClient.invalidateQueries(['hamada']); 
            toast.success("Comment added successfully!");
            
          
            if (from === 'details') getPostComments();
            if (callBack) callBack();
        },
        onError: () => toast.error("Failed to add comment")
    });

   
   function getPostComments() {
    const postId = post?.id || post?._id;
    if (!postId) return;

    axios.get(`https://route-posts.routemisr.com/posts/${postId}/comments`, {
        headers: { token: localStorage.getItem('token') }
    }).then((res) => {
       
        console.log("Found them!", res.data.data.comments); 
        
        const commentsList = res.data.data.comments || [];
        setVisibleComments(commentsList);
    }).catch((err) => {
        console.error("Error fetching comments:", err);
    });
}
    
    useEffect(() => {
        if (from === 'details' && post) {
            getPostComments();
        }
    }, [post?.id, post?._id, from]);

    return (
        <div className="w-full">
           
            {show ? (
                <div className="mt-3 transition-all">
                    <Input 
                        autoFocus
                        size="sm"
                        variant="faded"
                        value={commentBody}
                        onChange={(e) => setCommentBody(e.target.value)}
                        placeholder="Write a comment..."
                        endContent={
                            <Button 
                                size="sm" 
                                color="primary" 
                                isLoading={isAdding}
                                onPress={addCommentMutation} 
                                isDisabled={commentBody.trim() === ''}
                            >
                                Comment
                            </Button>
                        }
                    />
                </div>
            ) : (
                <div 
                    onClick={() => setShow(true)} 
                    className='text-end underline cursor-pointer text-gray-400 text-xs mt-2 hover:text-blue-500 transition-colors'
                >
                    Add Comment
                </div>
            )}

            
            <div className="my-4 space-y-3">
                {from === 'details' ? (
                    Array.isArray(visibleComments) && visibleComments.length > 0 ? (
                        visibleComments.map((comment) => (
                            <div key={comment._id} className="flex gap-3 text-start items-start">
                                <img 
                                    onError={(e) => { e.target.src = placeholder }} 
                                    className="rounded-full w-9 h-9 border"
                                    src={comment.commentCreator?.photo} 
                                    alt={comment.commentCreator?.name}
                                />
                                <div className="bg-gray-100 p-3 rounded-2xl flex-1 shadow-sm">
                                    <h3 className="font-bold text-xs text-blue-700">{comment.commentCreator?.name}</h3>
                                    <p className="text-gray-800 text-sm mt-1">{comment.content}</p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-400 text-center text-xs py-4 italic">No comments on this post yet.</p>
                    )
                ) : (
                    
                    post.topComment && (
                        <div className="flex gap-2 text-start items-start opacity-90">
                            <img 
                                onError={(e) => { e.target.src = placeholder }} 
                                className="rounded-full w-8 h-8" 
                                src={post.topComment?.commentCreator?.photo} 
                            />
                            <div className="bg-gray-50 p-2 rounded-xl flex-1 ">
                                <h3 className="font-bold text-[10px]">{post.topComment?.commentCreator?.name}</h3>
                                <p className="text-gray-700 text-xs">{post.topComment?.content}</p>
                            </div>
                        </div>
                    )
                )}

               
                {from !== 'details' && (
                    <Link 
                        className='text-xs font-bold text-blue-600 hover:underline' 
                        to={'/post-details/' + (post.id || post._id)}
                    >
                        View all comments...
                    </Link>
                )}
            </div>
        </div>
    );
}
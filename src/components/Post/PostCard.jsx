import { useState } from "react";
import PostContent from "./PostContent";
import PostHeader from "./PostHeader";
import PostReactions from "./PostReactions";
import PostComments from "./PostComments";
import { 
  Modal, 
  ModalContent, 
  ModalHeader, 
  ModalBody, 
  ModalFooter, 
  Button, 
  useDisclosure 
} from "@heroui/react";

export default function PostCard({ post, from, callBack }) {
    
    const [showCommentInput, setShowCommentInput] = useState(false);

    const { 
        isOpen: isDeleteOpen, 
        onOpen: onOpenDelete, 
        onOpenChange: onDeleteChange 
    } = useDisclosure();

    
    if (!post) return null;

    return (
        <div className="bg-white md:w-full rounded-xl shadow-md h-auto py-3 px-4 my-5 border border-gray-100 transition-all hover:shadow-lg">
            
            
            <PostHeader 
                post={post} 
                onDelete={onOpenDelete} 
                onEdit={(p) => console.log("Edit clicked for:", p)} 
                onUnsave={callBack} 
            />

            <PostContent post={post} />

            
            <PostReactions 
                post={post} 
                onCommentClick={() => setShowCommentInput(!showCommentInput)} 
            />

            
            <PostComments 
                post={post} 
                from={from} 
                callBack={callBack} 
                show={showCommentInput} 
                setShow={setShowCommentInput} 
            />

            
            <Modal 
                isOpen={isDeleteOpen} 
                onOpenChange={onDeleteChange}
                backdrop="blur"
                placement="center"
            >
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1 text-danger">Delete Post</ModalHeader>
                            <ModalBody>
                                <p className="text-gray-600">
                                    Are you sure you want to delete this post? This action cannot be undone and the post will be removed from your timeline.
                                </p>
                            </ModalBody>
                            <ModalFooter>
                                <Button variant="light" onPress={onClose}>
                                    Cancel
                                </Button>
                                <Button 
                                    color="danger" 
                                    onPress={() => {
                                        
                                        if (callBack) callBack();
                                        onClose();
                                    }}
                                >
                                    Confirm Delete
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>
        </div>
    );
}
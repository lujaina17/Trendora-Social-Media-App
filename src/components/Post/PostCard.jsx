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
    // 1. التحكم في إظهار وإخفاء الكومنتات
    const [showCommentInput, setShowCommentInput] = useState(false);

    // 2. التحكم في مودال المسح (Delete)
    const { 
        isOpen: isDeleteOpen, 
        onOpen: onOpenDelete, 
        onOpenChange: onDeleteChange 
    } = useDisclosure();

    // لو مفيش بوست ميرجعش حاجة عشان ميعملش Error
    if (!post) return null;

    return (
        <div className="bg-white md:w-full rounded-xl shadow-md h-auto py-3 px-4 my-5 border border-gray-100 transition-all hover:shadow-lg">
            
            {/* الجزء العلوي: اسم اليوزر، صورته، وزرار المسح/التعديل */}
            <PostHeader 
                post={post} 
                onDelete={onOpenDelete} 
                onEdit={(p) => console.log("Edit clicked for:", p)} 
                onUnsave={callBack} 
            />

            {/* محتوى البوست: الكلام والصورة */}
            <PostContent post={post} />

            {/* أزرار التفاعل: Like, Comment, Share */}
            {/* الـ Logic بتاع اللايك السريع والشير (Facebook Style) موجود جوه الكومبوننت ده */}
            <PostReactions 
                post={post} 
                onCommentClick={() => setShowCommentInput(!showCommentInput)} 
            />

            {/* قسم الكومنتات: بيظهر ويختفي بناءً على showCommentInput */}
            <PostComments 
                post={post} 
                from={from} 
                callBack={callBack} 
                show={showCommentInput} 
                setShow={setShowCommentInput} 
            />

            {/* مودال تأكيد المسح (HeroUI Modal) */}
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
                                        // هنا بننادي الـ callBack اللي جاي من الـ Home عشان يعمل refetch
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
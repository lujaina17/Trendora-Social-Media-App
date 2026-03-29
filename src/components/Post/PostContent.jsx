export default function PostContent({ post }) {
 
  const sharedPostData = post.sharedPost; 

  return (
    <div className="py-2 text-start">
      
      {post.body && (
        <p className="text-gray-800 text-[15px] mb-3 px-1 leading-relaxed">
          {post.body}
        </p>
      )}

      
      {!sharedPostData && post.image && (
        <div className="rounded-xl overflow-hidden border border-gray-100 bg-gray-50">
          <img 
            src={post.image} 
            className="w-full object-contain max-h-[450px]" 
            alt="post content" 
          />
        </div>
      )}

      
      {sharedPostData && (
        <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white mx-1 shadow-sm">
          
          
          <div className="flex items-center justify-between p-3 bg-gray-50/30 border-b border-gray-50">
            <div className="flex items-center gap-2">
              <img 
                src={sharedPostData.user?.photo} 
                className="w-9 h-9 rounded-full object-cover border border-gray-200" 
                alt="original author" 
              />
              <div className="flex flex-col">
                <span className="font-bold text-[14px] text-gray-900 leading-tight">
                    {sharedPostData.user?.name}
                </span>
                <span className="text-gray-500 text-[12px]">
                  Original Author
                </span>
              </div>
            </div>
           
            <span className="text-blue-500 text-[11px] font-bold uppercase tracking-wider">
               Original Post
            </span>
          </div>

          
          <div className="p-3">
            {sharedPostData.body && (
              <p className="text-gray-700 text-sm mb-3 leading-snug">
                {sharedPostData.body}
              </p>
            )}
            
            {sharedPostData.image && (
              <div className="rounded-xl overflow-hidden border border-gray-100">
                <img 
                  src={sharedPostData.image} 
                  className="w-full object-cover max-h-[350px]" 
                  alt="shared content" 
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
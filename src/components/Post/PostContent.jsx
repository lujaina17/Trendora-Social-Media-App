export default function PostContent({ post }) {
  // استخراج بيانات البوست المتشير من الـ object اللي شفناه في الـ Console
  const sharedPostData = post.sharedPost; 

  return (
    <div className="py-2 text-start">
      {/* 1. الكلام اللي إنتي كتبتيه (الـ Caption) */}
      {post.body && (
        <p className="text-gray-800 text-[15px] mb-3 px-1 leading-relaxed">
          {post.body}
        </p>
      )}

      {/* 2. لو بوست عادي (مش شير) اعرض صورته مباشرة */}
      {!sharedPostData && post.image && (
        <div className="rounded-xl overflow-hidden border border-gray-100 bg-gray-50">
          <img 
            src={post.image} 
            className="w-full object-contain max-h-[450px]" 
            alt="post content" 
          />
        </div>
      )}

      {/* 3. لو بوست "شير": اعرض البوكس الداخلي المنظم */}
      {sharedPostData && (
        <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white mx-1 shadow-sm">
          
          {/* هيدر البوست الداخلي (صورة واسم صاحب البوست الأصلي) */}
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
            {/* علامة تدل إنه بوست أصلي */}
            <span className="text-blue-500 text-[11px] font-bold uppercase tracking-wider">
               Original Post
            </span>
          </div>

          {/* محتوى البوست الداخلي (الكلام والصورة) */}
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
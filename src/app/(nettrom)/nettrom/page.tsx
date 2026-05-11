import Link from 'next/link';
import { NovelApi } from '@/api/novels';

export default async function HomePage() {
  let novels = [];
  try {
    novels = await NovelApi.getNovels();
  } catch (error) {
    console.error(error);
  }

  return (
    <div className="flex flex-col gap-[40px] px-4 md:px-0">
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <span className="text-blue-500">🔥</span> Truyện Chữ Mới Cập Nhật
          </h2>
          <Link href="/studio" className="text-sm font-medium text-blue-600 bg-blue-50 dark:bg-blue-900/30 px-4 py-2 rounded-lg hover:bg-blue-100 transition">
            Chuyển tới Creator Studio →
          </Link>
        </div>
        
        {novels.length === 0 ? (
          <p className="text-gray-500 italic p-12 border border-dashed border-gray-300 dark:border-gray-700 rounded-xl text-center">
            Hệ thống chưa có truyện nào. Hãy vào <Link href="/studio" className="text-blue-500 font-medium hover:underline">Creator Studio</Link> để là người đầu tiên đăng truyện!
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {novels.map((novel: any) => (
              <Link key={novel.id} href={`/nettrom/truyen-chu/${novel.slug}`} className="group flex flex-col rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800 bg-white dark:bg-zinc-900">
                <div className="relative aspect-[2/3] w-full overflow-hidden bg-gray-100 dark:bg-zinc-800">
                  {novel.coverImageUrl ? (
                    <img src={novel.coverImageUrl} alt={novel.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 dark:from-zinc-800 dark:to-zinc-900">
                      <span className="text-4xl opacity-20 mb-2">📚</span>
                      <span className="text-xs text-gray-400 font-medium uppercase tracking-widest">No Cover</span>
                    </div>
                  )}
                  {/* Status badge */}
                  <div className="absolute top-2 left-2 bg-blue-600/90 backdrop-blur text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase shadow-sm">
                    {novel.status === 'ONGOING' ? 'Đang ra' : 'Hoàn thành'}
                  </div>
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                <div className="p-3.5 flex-1 flex flex-col justify-between z-10 bg-white dark:bg-zinc-900">
                  <h3 className="font-bold text-[15px] leading-tight line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" title={novel.title}>
                    {novel.title}
                  </h3>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
                    <p className="text-[11px] font-medium text-gray-500 uppercase tracking-wide truncate max-w-[70%]">{novel.author?.username || 'Ẩn danh'}</p>
                    <span className="text-[11px] font-semibold text-gray-400 flex items-center gap-1 bg-gray-50 dark:bg-zinc-800 px-1.5 py-0.5 rounded">
                      👁️ {novel.viewCount}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import { NovelApi } from '@/api/novels';
import Link from 'next/link';

export default async function NovelDetailPage({ params }: { params: { slug: string } }) {
  let novel: any = null;
  try {
    novel = await NovelApi.getNovelBySlug(params.slug);
  } catch (err) {
    return <div className="p-8 text-center text-red-500 font-bold text-xl mt-20">Truyện không tồn tại hoặc lỗi máy chủ.</div>;
  }

  return (
    <div className="container mx-auto p-4 md:p-8 mt-4">
      <div className="flex flex-col md:flex-row gap-8 bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
        {novel.coverImageUrl ? (
          <img src={novel.coverImageUrl} alt={novel.title} className="w-full md:w-64 h-96 object-cover rounded-xl shadow-lg border border-gray-200 dark:border-gray-800" />
        ) : (
          <div className="w-full md:w-64 h-96 bg-gray-100 dark:bg-zinc-800 flex items-center justify-center rounded-xl shadow-md border border-gray-200 dark:border-gray-800">
            <span className="text-gray-400 font-medium">Không có ảnh bìa</span>
          </div>
        )}
        
        <div className="flex-1 space-y-4">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">{novel.title}</h1>
          <p className="text-lg text-gray-500 dark:text-gray-400">
            Tác giả: <span className="text-black dark:text-white font-bold">{novel.author?.username || 'Đang cập nhật'}</span>
          </p>
          <div className="flex items-center gap-4 text-sm font-medium">
            <span className="bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 px-4 py-1.5 rounded-full uppercase tracking-wider text-xs">
              {novel.status === 'ONGOING' ? 'Đang ra' : 'Đã hoàn thành'}
            </span>
            <span className="bg-gray-100 text-gray-700 dark:bg-zinc-800 dark:text-gray-300 px-4 py-1.5 rounded-full">
              👀 {novel.viewCount} lượt xem
            </span>
          </div>
          
          <div className="pt-6 border-t border-gray-100 dark:border-gray-800 mt-6">
            <h3 className="text-xl font-bold mb-3 text-blue-600 dark:text-blue-400">📖 Giới thiệu nội dung</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line text-lg">
              {novel.synopsis}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
          <span className="text-blue-600 dark:text-blue-400">📚</span> 
          Danh sách chương
          <span className="text-sm bg-gray-100 dark:bg-zinc-800 text-gray-500 dark:text-gray-400 px-3 py-1 rounded-full font-medium">
            {novel.chapters?.length || 0} chương
          </span>
        </h2>
        
        {novel.chapters?.length === 0 ? (
          <p className="text-gray-500 italic p-4 text-center bg-gray-50 dark:bg-zinc-800/50 rounded-xl">Truyện chưa có chương nào được đăng tải.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {novel.chapters.map((chapter: any) => (
              <Link key={chapter.id} href={`/nettrom/doc-chuong/${chapter.id}`}
                className="p-4 border border-gray-100 dark:border-gray-800 rounded-xl hover:bg-blue-50 hover:border-blue-200 dark:hover:bg-blue-900/20 dark:hover:border-blue-800 transition-all flex flex-col justify-center group shadow-sm hover:shadow">
                <span className="font-bold text-gray-800 dark:text-gray-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 truncate transition-colors" title={chapter.title}>
                  {chapter.title}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-500 mt-2 font-medium">
                  Cập nhật: {new Date(chapter.publishedAt).toLocaleDateString('vi-VN')}
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

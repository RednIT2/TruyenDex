import Link from 'next/link';
import { NovelApi } from '@/api/novels';

export default async function StudioDashboard() {
  let novels = [];
  try {
    novels = await NovelApi.getNovels();
  } catch (error) {
    console.error(error);
  }

  return (
    <div className="container mx-auto p-4 md:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl font-bold">Creator Studio</h1>
        <Link href="/studio/tao-truyen">
          <button className="bg-blue-600 text-white hover:bg-blue-700 h-10 px-4 py-2 rounded-md font-medium transition">
            + Đăng truyện mới
          </button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {novels.length === 0 ? (
          <p className="text-gray-500 italic">Chưa có truyện nào được đăng. Hãy bắt đầu bộ truyện đầu tiên của bạn!</p>
        ) : (
          novels.map((novel: any) => (
            <div key={novel.id} className="border border-gray-200 dark:border-gray-800 p-5 rounded-xl flex flex-col gap-3 shadow-sm bg-white dark:bg-zinc-900 transition hover:shadow-md">
              <h3 className="text-xl font-bold truncate" title={novel.title}>{novel.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-3">{novel.synopsis}</p>
              <div className="mt-auto flex gap-2 pt-4">
                <Link href={`/studio/${novel.id}`} className="flex-1">
                  <button className="w-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-sm font-medium py-2 rounded-lg transition">
                    Quản lý chương
                  </button>
                </Link>
                <Link href={`/nettrom/truyen-chu/${novel.slug}`} className="flex-1">
                  <button className="w-full bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-900/50 text-sm font-medium py-2 rounded-lg transition">
                    Xem truyện
                  </button>
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

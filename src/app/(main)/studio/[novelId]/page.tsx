"use client";
import { NovelApi } from '@/api/novels';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function NovelStudioPage({ params }: { params: { novelId: string } }) {
  const [novel, setNovel] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchNovelAndChapters = async () => {
    try {
      const novels = await NovelApi.getNovels();
      const currentNovel = novels.find((n: any) => n.id === params.novelId);
      if (currentNovel) {
        const fullNovel = await NovelApi.getNovelBySlug(currentNovel.slug);
        setNovel(fullNovel);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNovelAndChapters();
  }, [params.novelId]);

  const handleDelete = async (chapterId: string) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa chương này không? Dữ liệu không thể khôi phục!")) {
      try {
        await NovelApi.deleteChapter(chapterId);
        fetchNovelAndChapters(); // Tải lại danh sách
      } catch (err: any) {
        alert(err.message);
      }
    }
  };

  if (loading) return <div className="p-12 text-center text-gray-500 font-medium">Đang tải danh sách chương...</div>;
  if (!novel) return <div className="p-12 text-center text-red-500 font-medium">Không tìm thấy thông tin truyện.</div>;

  return (
    <div className="container mx-auto p-4 md:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <Link href="/studio" className="text-sm text-gray-500 hover:text-gray-800 dark:hover:text-gray-300 font-medium mb-2 inline-block transition">
            ← Quay lại Studio
          </Link>
          <h1 className="text-2xl font-bold line-clamp-1">Quản lý chương: <span className="text-blue-600 dark:text-blue-400">{novel.title}</span></h1>
        </div>
        <Link href={`/studio/${novel.id}/chuong-moi`}>
          <button className="bg-green-600 text-white hover:bg-green-700 h-10 px-4 py-2 rounded-lg font-medium transition shadow-sm hover:shadow">
            + Thêm Chương Mới
          </button>
        </Link>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="bg-gray-50 dark:bg-zinc-800/80 border-b border-gray-100 dark:border-gray-800">
              <th className="p-4 font-bold text-sm text-gray-600 dark:text-gray-400 w-24">Chương số</th>
              <th className="p-4 font-bold text-sm text-gray-600 dark:text-gray-400">Tên chương</th>
              <th className="p-4 font-bold text-sm text-gray-600 dark:text-gray-400 w-40">Ngày xuất bản</th>
              <th className="p-4 font-bold text-sm text-gray-600 dark:text-gray-400 text-right w-40">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {novel.chapters?.length === 0 ? (
              <tr>
                <td colSpan={4} className="p-12 text-center text-gray-500 italic bg-gray-50/50 dark:bg-zinc-900">
                  Truyện chưa có chương nào. Hãy tạo chương đầu tiên nhé!
                </td>
              </tr>
            ) : (
              novel.chapters?.map((chapter: any) => (
                <tr key={chapter.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition">
                  <td className="p-4 font-bold text-gray-700 dark:text-gray-300">#{chapter.chapterNumber}</td>
                  <td className="p-4 font-medium">{chapter.title}</td>
                  <td className="p-4 text-gray-500 text-sm font-medium">
                    {new Date(chapter.publishedAt).toLocaleDateString('vi-VN')}
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <Link href={`/studio/chuong/${chapter.id}/chinh-sua`}>
                      <button className="px-3 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 rounded-md transition text-sm font-semibold">
                        Sửa
                      </button>
                    </Link>
                    <button onClick={() => handleDelete(chapter.id)} className="px-3 py-1.5 bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400 rounded-md transition text-sm font-semibold">
                      Xóa
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

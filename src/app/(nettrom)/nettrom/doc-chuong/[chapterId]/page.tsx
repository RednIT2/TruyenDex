"use client";
import { NovelApi } from '@/api/novels';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function ChapterReaderPage({ params }: { params: { chapterId: string } }) {
  const [chapter, setChapter] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  // Tùy chỉnh người đọc (Reader Settings)
  const [fontSize, setFontSize] = useState(22);
  const [theme, setTheme] = useState<'light' | 'dark' | 'sepia'>('light');

  useEffect(() => {
    NovelApi.getChapterDetail(params.chapterId)
      .then(res => {
        setChapter(res);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [params.chapterId]);

  if (loading) return (
    <div className="min-h-screen flex flex-col gap-4 items-center justify-center bg-gray-50 dark:bg-[#121212]">
      <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-gray-500 font-medium">Đang tải chương...</p>
    </div>
  );
  if (!chapter) return <div className="min-h-screen flex items-center justify-center text-red-500 font-bold text-xl">Lỗi: Không tìm thấy chương truyện.</div>;

  const themeClasses = {
    light: 'bg-[#f4f5f7] text-[#111111]', // Màu xám rất nhạt, dịu mắt hơn trắng tinh
    dark: 'bg-[#121212] text-[#d4d4d4]', // Tối sâu
    sepia: 'bg-[#fbf0d9] text-[#5f4b32]' // Màu giấy ngả vàng truyền thống
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${themeClasses[theme]}`}>
      {/* Menu Bar (Cố định ở trên) */}
      <div className="sticky top-0 z-50 bg-[#1f1f1f]/95 backdrop-blur-md text-gray-200 px-4 py-3 md:px-6 md:py-4 flex flex-col md:flex-row justify-between items-center gap-4 shadow-xl border-b border-gray-800">
        <div className="flex flex-col items-center md:items-start w-full md:w-auto">
          <Link href={`/nettrom/truyen-chu/${chapter.novel?.slug}`} className="text-blue-400 hover:text-blue-300 transition text-sm font-semibold mb-1 flex items-center gap-1">
            <span>←</span> {chapter.novel?.title}
          </Link>
          <h1 className="text-lg md:text-xl font-bold text-white truncate max-w-[300px] md:max-w-md">{chapter.title}</h1>
        </div>
        
        {/* Settings Panel */}
        <div className="flex flex-wrap items-center justify-center gap-4 bg-black/40 px-5 py-2.5 rounded-full border border-gray-700/50">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-medium uppercase tracking-wider text-gray-400 mr-1">Nền</span>
            <button onClick={() => setTheme('light')} className={`w-7 h-7 rounded-full bg-[#f4f5f7] shadow-inner transition-all hover:scale-110 ${theme === 'light' ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-[#1f1f1f]' : ''}`} title="Sáng"></button>
            <button onClick={() => setTheme('sepia')} className={`w-7 h-7 rounded-full bg-[#fbf0d9] shadow-inner transition-all hover:scale-110 ${theme === 'sepia' ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-[#1f1f1f]' : ''}`} title="Giấy cũ"></button>
            <button onClick={() => setTheme('dark')} className={`w-7 h-7 rounded-full bg-[#121212] shadow-inner border border-gray-600 transition-all hover:scale-110 ${theme === 'dark' ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-[#1f1f1f]' : ''}`} title="Tối"></button>
          </div>
          <div className="w-px h-6 bg-gray-700 hidden sm:block"></div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium uppercase tracking-wider text-gray-400 mr-1">Cỡ chữ</span>
            <button onClick={() => setFontSize(f => Math.max(14, f - 2))} className="w-8 h-8 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center font-bold text-lg transition-colors">-</button>
            <span className="w-6 text-center font-bold text-white">{fontSize}</span>
            <button onClick={() => setFontSize(f => Math.min(48, f + 2))} className="w-8 h-8 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center font-bold text-lg transition-colors">+</button>
          </div>
        </div>
      </div>

      {/* Reader Content */}
      <div className="max-w-4xl mx-auto px-5 py-12 md:px-8 md:py-20 pb-32">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center leading-tight" style={{ fontFamily: '"Palatino Linotype", "Book Antiqua", Palatino, serif' }}>{chapter.title}</h2>
        <div 
          className="reader-content"
          style={{ 
            fontFamily: '"Palatino Linotype", "Book Antiqua", Palatino, serif',
            fontSize: `${fontSize}px`, 
            lineHeight: 1.85,
            wordWrap: 'break-word'
          }}
          dangerouslySetInnerHTML={{ __html: chapter.content }}
        />
      </div>
      
      {/* Footer Navigation (Chuyển chương) */}
      <div className="fixed bottom-0 left-0 w-full bg-[#1f1f1f]/95 backdrop-blur border-t border-gray-800 p-4 flex justify-center gap-4 z-40">
        <button className="bg-gray-800 hover:bg-gray-700 text-gray-300 font-medium px-6 py-2.5 rounded-full transition cursor-not-allowed opacity-50">
          ← Chương trước
        </button>
        <button className="bg-blue-600 hover:bg-blue-500 text-white font-medium px-6 py-2.5 rounded-full transition shadow-lg shadow-blue-900/20 cursor-not-allowed opacity-50">
          Chương sau →
        </button>
      </div>
    </div>
  );
}

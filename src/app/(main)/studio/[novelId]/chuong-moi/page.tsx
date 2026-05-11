"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { NovelApi } from '@/api/novels';
import dynamic from 'next/dynamic';
import Link from 'next/link';

// Load react-quill dynamically ở phía client để tránh lỗi SSR window is not defined
const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });
import 'react-quill/dist/quill.snow.css';

export default function CreateChapterPage({ params }: { params: { novelId: string } }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    chapterNumber: 1,
    title: '',
    content: '',
    status: 'PUBLISHED'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await NovelApi.createChapter(params.novelId, {
        ...formData,
        chapterNumber: Number(formData.chapterNumber)
      });
      router.push('/studio');
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const modules = {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{'list': 'ordered'}, {'list': 'bullet'}, {'indent': '-1'}, {'indent': '+1'}],
      ['clean']
    ],
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 pb-20">
      <div className="flex items-center gap-4 mb-6">
        <Link href="/studio" className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
          ← Quay lại
        </Link>
        <h1 className="text-2xl font-bold">Viết Chương Mới</h1>
      </div>
      
      {error && <div className="bg-red-100 text-red-600 p-4 rounded-lg mb-6 text-sm">{error}</div>}
      
      <form onSubmit={handleSubmit} className="space-y-5 bg-white dark:bg-zinc-900 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-semibold mb-2">Số thứ tự chương <span className="text-red-500">*</span></label>
            <input required type="number" min="1"
              className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-transparent focus:ring-2 focus:ring-blue-500 outline-none transition"
              value={formData.chapterNumber} onChange={e => setFormData({...formData, chapterNumber: Number(e.target.value)})} />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Tên chương <span className="text-red-500">*</span></label>
            <input required type="text" placeholder="VD: Chương 1: Trùng sinh"
              className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-transparent focus:ring-2 focus:ring-blue-500 outline-none transition"
              value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-semibold mb-2">Nội dung chương <span className="text-red-500">*</span></label>
          <div className="bg-white text-black rounded-lg overflow-hidden border border-gray-300 dark:border-gray-700">
            <ReactQuill 
              theme="snow" 
              value={formData.content} 
              onChange={(val) => setFormData({...formData, content: val})} 
              modules={modules}
              className="h-[600px] mb-12"
            />
          </div>
        </div>
        
        <div className="pt-8">
          <button disabled={loading || !formData.content} type="submit" 
            className="w-full bg-green-600 text-white font-medium px-4 py-3 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition">
            {loading ? 'Đang xuất bản...' : 'Xuất bản chương'}
          </button>
        </div>
      </form>
    </div>
  );
}

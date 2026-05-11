"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { NovelApi } from '@/api/novels';
import Link from 'next/link';

export default function CreateNovelPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ title: '', synopsis: '', coverImageUrl: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await NovelApi.createNovel(formData);
      router.push('/studio');
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 md:p-8">
      <div className="flex items-center gap-4 mb-6">
        <Link href="/studio" className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
          ← Quay lại
        </Link>
        <h1 className="text-2xl font-bold">Đăng Truyện Mới</h1>
      </div>
      
      {error && <div className="bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 p-4 rounded-lg mb-6 text-sm">{error}</div>}
      
      <form onSubmit={handleSubmit} className="space-y-5 bg-white dark:bg-zinc-900 p-6 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm">
        <div>
          <label className="block text-sm font-semibold mb-2">Tên truyện <span className="text-red-500">*</span></label>
          <input required type="text" placeholder="Nhập tên truyện..."
            className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-transparent focus:ring-2 focus:ring-blue-500 outline-none transition"
            value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
        </div>
        
        <div>
          <label className="block text-sm font-semibold mb-2">Ảnh bìa (URL)</label>
          <input type="url" placeholder="https://..."
            className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-transparent focus:ring-2 focus:ring-blue-500 outline-none transition"
            value={formData.coverImageUrl} onChange={e => setFormData({...formData, coverImageUrl: e.target.value})} />
        </div>
        
        <div>
          <label className="block text-sm font-semibold mb-2">Tóm tắt (Giới thiệu) <span className="text-red-500">*</span></label>
          <textarea required rows={6} placeholder="Giới thiệu nội dung truyện..."
            className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-transparent focus:ring-2 focus:ring-blue-500 outline-none transition resize-y"
            value={formData.synopsis} onChange={e => setFormData({...formData, synopsis: e.target.value})} />
        </div>
        
        <div className="pt-2">
          <button disabled={loading} type="submit" 
            className="w-full bg-blue-600 text-white font-medium px-4 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition">
            {loading ? 'Đang khởi tạo...' : 'Tạo bộ truyện'}
          </button>
        </div>
      </form>
    </div>
  );
}

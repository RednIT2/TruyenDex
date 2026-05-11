"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { NovelApi } from '@/api/novels';
import dynamic from 'next/dynamic';
import Link from 'next/link';

// Load react-quill dynamically
const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });
import 'react-quill/dist/quill.snow.css';

export default function EditChapterPage({ params }: { params: { chapterId: string } }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  
  const [novelId, setNovelId] = useState('');
  const [formData, setFormData] = useState({
    chapterNumber: 1,
    title: '',
    content: '',
    status: 'PUBLISHED'
  });

  useEffect(() => {
    NovelApi.getChapterDetail(params.chapterId)
      .then(res => {
        setFormData({
          chapterNumber: res.chapterNumber,
          title: res.title,
          content: res.content,
          status: res.status
        });
        setNovelId(res.novelId);
        setLoading(false);
      })
      .catch(err => {
        setError("Lỗi tải thông tin chương: " + err.message);
        setLoading(false);
      });
  }, [params.chapterId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await NovelApi.updateChapter(params.chapterId, {
        ...formData,
        chapterNumber: Number(formData.chapterNumber)
      });
      router.push(`/studio/${novelId}`);
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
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

  if (loading) return <div className="p-12 text-center text-gray-500 font-medium">Đang tải dữ liệu chương...</div>;

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 pb-20">
      <div className="flex items-center gap-4 mb-6">
        {novelId ? (
          <Link href={`/studio/${novelId}`} className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 font-medium">
            ← Quay lại Danh sách chương
          </Link>
        ) : (
          <Link href="/studio" className="text-gray-500 hover:text-gray-700 font-medium">
            ← Quay lại Studio
          </Link>
        )}
        <h1 className="text-2xl font-bold">Chỉnh Sửa Chương</h1>
      </div>
      
      {error && <div className="bg-red-50 text-red-600 border border-red-100 p-4 rounded-lg mb-6 text-sm">{error}</div>}
      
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
          <button disabled={saving || !formData.content} type="submit" 
            className="w-full bg-blue-600 text-white font-medium px-4 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-sm hover:shadow">
            {saving ? 'Đang lưu...' : 'Lưu Thay Đổi'}
          </button>
        </div>
      </form>
    </div>
  );
}

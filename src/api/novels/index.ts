const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export const NovelApi = {
  getNovels: async () => {
    const res = await fetch(`${API_URL}/novels`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch novels');
    return res.json();
  },

  getNovelBySlug: async (slug: string) => {
    const res = await fetch(`${API_URL}/novels/${slug}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch novel');
    return res.json();
  },

  createNovel: async (data: { title: string; synopsis: string; coverImageUrl?: string }) => {
    const res = await fetch(`${API_URL}/novels`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Failed to create novel');
    }
    return res.json();
  },

  createChapter: async (novelId: string, data: { chapterNumber: number; title: string; content: string; status?: string }) => {
    const res = await fetch(`${API_URL}/chapters/novel/${novelId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Failed to create chapter');
    }
    return res.json();
  },

  getChapterDetail: async (chapterId: string) => {
    const res = await fetch(`${API_URL}/chapters/${chapterId}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch chapter');
    return res.json();
  },

  updateChapter: async (chapterId: string, data: { chapterNumber: number; title: string; content: string; status?: string }) => {
    const res = await fetch(`${API_URL}/chapters/${chapterId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Failed to update chapter');
    }
    return res.json();
  },

  deleteChapter: async (chapterId: string) => {
    const res = await fetch(`${API_URL}/chapters/${chapterId}`, {
      method: 'DELETE',
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Failed to delete chapter');
    }
    return res.json();
  }
};

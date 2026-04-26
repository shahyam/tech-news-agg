export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  source: string;
  author: string;
  date: string;
  topics: string[];
  imageUrl: string;
  url: string;
  type?: 'news' | 'social';
}

const API_BASE = import.meta.env.VITE_API_URL ?? '';

export const getAllArticles = async (): Promise<Article[]> => {
  const res = await fetch(`${API_BASE}/api/news`);
  if (!res.ok) throw new Error(`Server error: ${res.status}`);
  const data = await res.json();
  return data.articles as Article[];
};

export const refreshArticles = async (): Promise<Article[]> => {
  const res = await fetch(`${API_BASE}/api/news/refresh`, { method: 'POST' });
  if (!res.ok) throw new Error(`Server error: ${res.status}`);
  const data = await res.json();
  return data.articles as Article[];
};

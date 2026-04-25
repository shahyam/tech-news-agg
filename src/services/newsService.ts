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

export const getAllArticles = async (): Promise<Article[]> => {
  const res = await fetch('/api/news');
  if (!res.ok) throw new Error(`Server error: ${res.status}`);
  const data = await res.json();
  return data.articles as Article[];
};

export const refreshArticles = async (): Promise<Article[]> => {
  const res = await fetch('/api/news/refresh', { method: 'POST' });
  if (!res.ok) throw new Error(`Server error: ${res.status}`);
  const data = await res.json();
  return data.articles as Article[];
};

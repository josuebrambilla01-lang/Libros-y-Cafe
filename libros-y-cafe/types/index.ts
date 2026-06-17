export type Article = {
  id: string;
  slugWeb: string;
  slugSubstack: string;
  title: string;
  subtitle?: string;
  excerpt: string;
  contentHtml: string;
  coverImage?: string;
  authorName: string;
  publishedAt: string;
  updatedAt?: string;
  readingTimeMin: number;
  tags: string[];
  canonicalUrl: string;
  substackUrl: string;
};

export type PaginatedArticles = {
  articles: Article[];
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
};

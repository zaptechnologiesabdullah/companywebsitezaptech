export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "") || "http://localhost:8000/api";

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  tldr_answer: string | null;
  content: string;
  featured_image: string | null;
  featured_image_alt: string | null;
  category: string;
  tags: string[] | null;
  author_name: string;
  author_role: string | null;
  reading_time_minutes: number;
  meta_title: string | null;
  meta_description: string | null;
  canonical_url: string | null;
  og_image: string | null;
  key_takeaways: string[] | null;
  faqs: BlogFaq[] | null;
  status: "draft" | "published";
  is_featured: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface BlogPostSummary {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  featured_image: string | null;
  featured_image_alt: string | null;
  category: string;
  reading_time_minutes: number;
  published_at: string | null;
  is_featured?: boolean;
}

export interface BlogListResponse {
  data: BlogPost[];
  meta: {
    total: number;
    categories: string[];
  };
}

export interface BlogDetailResponse {
  data: BlogPost;
  related: BlogPostSummary[];
}

export interface AdminBlogListResponse {
  data: BlogPost[];
  meta: {
    total: number;
    published: number;
    draft: number;
  };
}

export interface BlogPostPayload {
  title: string;
  slug?: string | null;
  excerpt: string;
  tldr_answer?: string | null;
  content: string;
  featured_image?: string | null;
  featured_image_alt?: string | null;
  category: string;
  tags?: string[] | null;
  author_name?: string | null;
  author_role?: string | null;
  reading_time_minutes?: number | null;
  meta_title?: string | null;
  meta_description?: string | null;
  canonical_url?: string | null;
  og_image?: string | null;
  key_takeaways?: string[] | null;
  faqs?: BlogFaq[] | null;
  status: "draft" | "published";
  is_featured: boolean;
  published_at?: string | null;
}

export class ApiError extends Error {
  status: number;
  errors?: Record<string, string[]>;

  constructor(message: string, status: number, errors?: Record<string, string[]>) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

async function handleJsonResponse<T>(response: Response): Promise<T> {
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const firstFieldError = body?.errors
      ? Object.values(body.errors as Record<string, string[]>)[0]?.[0]
      : undefined;
    throw new ApiError(
      firstFieldError || body?.message || `Request failed (${response.status})`,
      response.status,
      body?.errors
    );
  }
  return body as T;
}

export async function fetchPublicBlogPosts(params?: {
  category?: string;
  tag?: string;
  search?: string;
  featured?: boolean;
}): Promise<BlogListResponse> {
  const qs = new URLSearchParams();
  if (params?.category && params.category !== "All") qs.set("category", params.category);
  if (params?.tag) qs.set("tag", params.tag);
  if (params?.search?.trim()) qs.set("search", params.search.trim());
  if (params?.featured) qs.set("featured", "1");

  const query = qs.toString() ? `?${qs.toString()}` : "";
  const res = await fetch(`${API_BASE_URL}/blog${query}`, {
    headers: { Accept: "application/json" },
  });
  return handleJsonResponse<BlogListResponse>(res);
}

export async function fetchPublicBlogPostBySlug(slug: string): Promise<BlogDetailResponse> {
  const res = await fetch(`${API_BASE_URL}/blog/${encodeURIComponent(slug)}`, {
    headers: { Accept: "application/json" },
  });
  return handleJsonResponse<BlogDetailResponse>(res);
}

export async function fetchAdminBlogPosts(
  token: string,
  params?: { status?: string; category?: string; search?: string }
): Promise<AdminBlogListResponse> {
  const qs = new URLSearchParams();
  if (params?.status && params.status !== "all") qs.set("status", params.status);
  if (params?.category && params.category !== "all") qs.set("category", params.category);
  if (params?.search?.trim()) qs.set("search", params.search.trim());

  const query = qs.toString() ? `?${qs.toString()}` : "";
  const res = await fetch(`${API_BASE_URL}/admin/blog-posts${query}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  });
  return handleJsonResponse<AdminBlogListResponse>(res);
}

export async function createAdminBlogPost(
  token: string,
  payload: BlogPostPayload
): Promise<{ message: string; data: BlogPost }> {
  const res = await fetch(`${API_BASE_URL}/admin/blog-posts`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });
  return handleJsonResponse<{ message: string; data: BlogPost }>(res);
}

export async function updateAdminBlogPost(
  token: string,
  id: number,
  payload: Partial<BlogPostPayload>
): Promise<{ message: string; data: BlogPost }> {
  const res = await fetch(`${API_BASE_URL}/admin/blog-posts/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });
  return handleJsonResponse<{ message: string; data: BlogPost }>(res);
}

export async function deleteAdminBlogPost(
  token: string,
  id: number
): Promise<{ message: string }> {
  const res = await fetch(`${API_BASE_URL}/admin/blog-posts/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  });
  return handleJsonResponse<{ message: string }>(res);
}

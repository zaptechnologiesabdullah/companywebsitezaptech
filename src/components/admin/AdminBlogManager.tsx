import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import {
  Plus,
  Pencil,
  Trash2,
  ExternalLink,
  Search,
  Star,
  Loader2,
  FileText,
  CheckCircle2,
  Clock,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import {
  fetchAdminBlogPosts,
  createAdminBlogPost,
  updateAdminBlogPost,
  deleteAdminBlogPost,
  ApiError,
  type BlogPost,
  type BlogFaq,
  type BlogPostPayload,
} from "@/lib/blogApi";

const DEFAULT_CATEGORIES = [
  "Software Engineering",
  "AI & Automation",
  "Web Development",
  "Mobile Apps",
  "UI/UX Design",
  "SEO & Growth",
];

interface FormState {
  title: string;
  slug: string;
  excerpt: string;
  tldr_answer: string;
  content: string;
  featured_image: string;
  featured_image_alt: string;
  category: string;
  tagsText: string;
  author_name: string;
  author_role: string;
  reading_time_minutes: string;
  meta_title: string;
  meta_description: string;
  canonical_url: string;
  og_image: string;
  key_takeaways: string[];
  faqs: BlogFaq[];
  status: "draft" | "published";
  is_featured: boolean;
}

const emptyForm = (): FormState => ({
  title: "",
  slug: "",
  excerpt: "",
  tldr_answer: "",
  content: "",
  featured_image: "",
  featured_image_alt: "",
  category: "Software Engineering",
  tagsText: "",
  author_name: "Zap Technologies Engineering Team",
  author_role: "Full-Stack & AI Architects",
  reading_time_minutes: "",
  meta_title: "",
  meta_description: "",
  canonical_url: "",
  og_image: "",
  key_takeaways: [""],
  faqs: [],
  status: "draft",
  is_featured: false,
});

function postToForm(post: BlogPost): FormState {
  return {
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    tldr_answer: post.tldr_answer || "",
    content: post.content,
    featured_image: post.featured_image || "",
    featured_image_alt: post.featured_image_alt || "",
    category: post.category,
    tagsText: (post.tags || []).join(", "),
    author_name: post.author_name || "Zap Technologies Engineering Team",
    author_role: post.author_role || "",
    reading_time_minutes: post.reading_time_minutes ? String(post.reading_time_minutes) : "",
    meta_title: post.meta_title || "",
    meta_description: post.meta_description || "",
    canonical_url: post.canonical_url || "",
    og_image: post.og_image || "",
    key_takeaways:
      post.key_takeaways && post.key_takeaways.length > 0 ? [...post.key_takeaways] : [""],
    faqs: post.faqs && post.faqs.length > 0 ? post.faqs.map((f) => ({ ...f })) : [],
    status: post.status,
    is_featured: post.is_featured,
  };
}

const AdminBlogManager = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [meta, setMeta] = useState({ total: 0, published: 0, draft: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">("all");

  // Editor Modal State
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorTab, setEditorTab] = useState<"content" | "seo">("content");
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm());
  const [isSaving, setIsSaving] = useState(false);

  // Delete Confirmation State
  const [deletingPost, setDeletingPost] = useState<BlogPost | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const getToken = useCallback(() => {
    const token = localStorage.getItem("admin_token");
    if (!token) {
      navigate("/admin/login");
      return null;
    }
    return token;
  }, [navigate]);

  const loadPosts = useCallback(async () => {
    const token = getToken();
    if (!token) return;
    setIsLoading(true);
    try {
      const res = await fetchAdminBlogPosts(token, {
        status: statusFilter,
        search,
      });
      setPosts(res.data);
      setMeta(res.meta);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        localStorage.removeItem("admin_token");
        navigate("/admin/login");
        return;
      }
      toast({
        title: "Failed to load blog posts",
        description: err instanceof Error ? err.message : "Unexpected error",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }, [getToken, navigate, search, statusFilter, toast]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadPosts();
    }, 200);
    return () => clearTimeout(timer);
  }, [loadPosts]);

  const openCreateModal = () => {
    setEditingPost(null);
    setForm(emptyForm());
    setEditorTab("content");
    setEditorOpen(true);
  };

  const openEditModal = (post: BlogPost) => {
    setEditingPost(post);
    setForm(postToForm(post));
    setEditorTab("content");
    setEditorOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = getToken();
    if (!token) return;

    if (!form.title.trim() || !form.excerpt.trim() || !form.content.trim() || !form.category.trim()) {
      toast({
        title: "Missing required fields",
        description: "Title, category, excerpt, and content are required.",
        variant: "destructive",
      });
      return;
    }

    const cleanedTags = form.tagsText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    const cleanedTakeaways = form.key_takeaways.map((k) => k.trim()).filter(Boolean);
    const cleanedFaqs = form.faqs
      .map((f) => ({ question: f.question.trim(), answer: f.answer.trim() }))
      .filter((f) => f.question && f.answer);

    const payload: BlogPostPayload = {
      title: form.title.trim(),
      slug: form.slug.trim() || null,
      excerpt: form.excerpt.trim(),
      tldr_answer: form.tldr_answer.trim() || null,
      content: form.content.trim(),
      featured_image: form.featured_image.trim() || null,
      featured_image_alt: form.featured_image_alt.trim() || null,
      category: form.category.trim(),
      tags: cleanedTags.length > 0 ? cleanedTags : null,
      author_name: form.author_name.trim() || "Zap Technologies Engineering Team",
      author_role: form.author_role.trim() || null,
      reading_time_minutes: form.reading_time_minutes
        ? Math.max(1, parseInt(form.reading_time_minutes, 10))
        : null,
      meta_title: form.meta_title.trim() || null,
      meta_description: form.meta_description.trim() || null,
      canonical_url: form.canonical_url.trim() || null,
      og_image: form.og_image.trim() || null,
      key_takeaways: cleanedTakeaways.length > 0 ? cleanedTakeaways : null,
      faqs: cleanedFaqs.length > 0 ? cleanedFaqs : null,
      status: form.status,
      is_featured: form.is_featured,
    };

    setIsSaving(true);
    try {
      if (editingPost) {
        await updateAdminBlogPost(token, editingPost.id, payload);
        toast({ title: "Blog post updated", description: `"${payload.title}" has been saved.` });
      } else {
        await createAdminBlogPost(token, payload);
        toast({ title: "Blog post created", description: `"${payload.title}" has been created.` });
      }
      setEditorOpen(false);
      await loadPosts();
    } catch (err) {
      toast({
        title: "Save failed",
        description: err instanceof Error ? err.message : "Could not save blog post",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleStatus = async (post: BlogPost) => {
    const token = getToken();
    if (!token) return;
    const nextStatus = post.status === "published" ? "draft" : "published";
    try {
      await updateAdminBlogPost(token, post.id, { status: nextStatus });
      toast({
        title: nextStatus === "published" ? "Post published" : "Moved to draft",
        description: `"${post.title}" is now ${nextStatus}.`,
      });
      await loadPosts();
    } catch (err) {
      toast({
        title: "Update failed",
        description: err instanceof Error ? err.message : "Could not update status",
        variant: "destructive",
      });
    }
  };

  const handleToggleFeatured = async (post: BlogPost) => {
    const token = getToken();
    if (!token) return;
    try {
      await updateAdminBlogPost(token, post.id, { is_featured: !post.is_featured });
      toast({
        title: !post.is_featured ? "Marked as featured" : "Removed from featured",
        description: post.title,
      });
      await loadPosts();
    } catch (err) {
      toast({
        title: "Update failed",
        description: err instanceof Error ? err.message : "Could not update featured state",
        variant: "destructive",
      });
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingPost) return;
    const token = getToken();
    if (!token) return;
    setIsDeleting(true);
    try {
      await deleteAdminBlogPost(token, deletingPost.id);
      toast({ title: "Post deleted", description: `"${deletingPost.title}" was removed.` });
      setDeletingPost(null);
      await loadPosts();
    } catch (err) {
      toast({
        title: "Delete failed",
        description: err instanceof Error ? err.message : "Could not delete post",
        variant: "destructive",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Blog Posts (SEO / AEO / GEO)</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Create, edit, publish, and optimize articles with TL;DR answers, takeaways, and FAQs.
          </p>
        </div>
        <Button
          onClick={openCreateModal}
          className="rounded-lg bg-brand-navy hover:bg-brand-navy-mid text-white font-semibold gap-2 w-fit"
        >
          <Plus className="w-4 h-4" />
          New Blog Post
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-xl p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Total Posts
            </p>
            <p className="text-2xl font-bold text-foreground mt-1">{meta.total}</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-brand-steel-light text-brand-navy flex items-center justify-center">
            <FileText className="w-5 h-5" />
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Published
            </p>
            <p className="text-2xl font-bold text-foreground mt-1">{meta.published}</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-700 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Drafts
            </p>
            <p className="text-2xl font-bold text-foreground mt-1">{meta.draft}</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-brand-gold-soft text-brand-gold-dark flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            placeholder="Search by title, slug, or excerpt..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 rounded-lg border-border bg-card h-10"
          />
        </div>
        <div className="flex items-center gap-2">
          {(["all", "published", "draft"] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold capitalize transition-colors ${
                statusFilter === st
                  ? "bg-brand-navy text-white"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center p-12">
            <Loader2 className="w-7 h-7 animate-spin text-brand-navy" />
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center p-12 text-muted-foreground">
            <FileText className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="font-medium text-foreground">No blog posts found.</p>
            <p className="text-xs mt-1">Create your first SEO/AEO-optimized article to get started.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b border-border">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Article</th>
                  <th className="px-5 py-3.5 font-semibold">Category</th>
                  <th className="px-5 py-3.5 font-semibold">Status</th>
                  <th className="px-5 py-3.5 font-semibold">Featured</th>
                  <th className="px-5 py-3.5 font-semibold">Updated</th>
                  <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {posts.map((post) => (
                  <tr key={post.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-5 py-4 max-w-md">
                      <p className="font-semibold text-foreground line-clamp-1">{post.title}</p>
                      <p className="text-xs text-muted-foreground font-mono mt-0.5 truncate">
                        /blog/{post.slug}
                      </p>
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-brand-steel-light text-brand-navy">
                        {post.category}
                      </span>
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(post)}
                        title="Click to toggle draft/published"
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border transition-colors ${
                          post.status === "published"
                            ? "bg-emerald-500/10 text-emerald-700 border-emerald-500/30 hover:bg-emerald-500/20"
                            : "bg-brand-gold-soft text-brand-gold-dark border-brand-gold/40 hover:bg-brand-gold/20"
                        }`}
                      >
                        {post.status}
                      </button>
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleToggleFeatured(post)}
                        aria-label="Toggle featured"
                        className="p-1.5 rounded-md hover:bg-secondary transition-colors"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            post.is_featured
                              ? "fill-brand-gold text-brand-gold"
                              : "text-muted-foreground"
                          }`}
                        />
                      </button>
                    </td>
                    <td className="px-5 py-4 text-xs text-muted-foreground whitespace-nowrap">
                      {format(new Date(post.updated_at), "MMM d, yyyy")}
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap text-right">
                      <div className="inline-flex items-center gap-1.5">
                        {post.status === "published" && (
                          <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                            <a
                              href={`/blog/${post.slug}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="View live post"
                            >
                              <ExternalLink className="w-4 h-4 text-brand-navy" />
                            </a>
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => openEditModal(post)}
                          title="Edit post"
                        >
                          <Pencil className="w-4 h-4 text-foreground" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive hover:text-destructive"
                          onClick={() => setDeletingPost(post)}
                          title="Delete post"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      <Dialog open={editorOpen} onOpenChange={setEditorOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">
              {editingPost ? "Edit Blog Post" : "Create New Blog Post"}
            </DialogTitle>
            <DialogDescription>
              Configure article content, answer-first TL;DR, key takeaways, FAQs, and SEO metadata.
            </DialogDescription>
          </DialogHeader>

          {/* Modal Tab Switcher */}
          <div className="flex gap-2 border-b border-border pb-3">
            <button
              type="button"
              onClick={() => setEditorTab("content")}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                editorTab === "content"
                  ? "bg-brand-navy text-white"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              1. Content &amp; Publishing
            </button>
            <button
              type="button"
              onClick={() => setEditorTab("seo")}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                editorTab === "seo"
                  ? "bg-brand-navy text-white"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              2. SEO / AEO / GEO &amp; FAQs
            </button>
          </div>

          <form onSubmit={handleSave} className="space-y-5 mt-2">
            {editorTab === "content" ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5 sm:col-span-2">
                    <Label htmlFor="blog-title">Title *</Label>
                    <Input
                      id="blog-title"
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      placeholder="How to Build a Production-Ready AI Web & Mobile MVP"
                      required
                      maxLength={255}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="blog-slug">Slug (auto-generated if blank)</Label>
                    <Input
                      id="blog-slug"
                      value={form.slug}
                      onChange={(e) => setForm({ ...form, slug: e.target.value })}
                      placeholder="build-ai-web-mobile-mvp"
                      className="font-mono text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="blog-category">Category *</Label>
                    <select
                      id="blog-category"
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    >
                      {DEFAULT_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                  <div className="space-y-1.5">
                    <Label htmlFor="blog-status">Status *</Label>
                    <select
                      id="blog-status"
                      value={form.status}
                      onChange={(e) =>
                        setForm({ ...form, status: e.target.value as "draft" | "published" })
                      }
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="blog-readtime">Reading Time (min)</Label>
                    <Input
                      id="blog-readtime"
                      type="number"
                      min={1}
                      max={120}
                      value={form.reading_time_minutes}
                      onChange={(e) => setForm({ ...form, reading_time_minutes: e.target.value })}
                      placeholder="Auto"
                    />
                  </div>

                  <label className="flex items-center gap-2.5 h-10 px-3 rounded-md border border-input bg-background cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.is_featured}
                      onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
                      className="rounded border-border"
                    />
                    <span className="text-sm font-medium text-foreground">Featured Article</span>
                  </label>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="blog-excerpt">Excerpt (140–240 chars) *</Label>
                  <Textarea
                    id="blog-excerpt"
                    rows={2}
                    value={form.excerpt}
                    onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                    placeholder="Concise summary for cards and fallback meta description..."
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="blog-tldr">
                    Answer-First TL;DR (40–60 words for Google AI Overviews &amp; LLMs)
                  </Label>
                  <Textarea
                    id="blog-tldr"
                    rows={3}
                    value={form.tldr_answer}
                    onChange={(e) => setForm({ ...form, tldr_answer: e.target.value })}
                    placeholder="Direct, self-contained answer summarizing the article's core recommendation..."
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="blog-content">
                    Content (Markdown: ## headings, - lists, | tables |) *
                  </Label>
                  <Textarea
                    id="blog-content"
                    rows={10}
                    value={form.content}
                    onChange={(e) => setForm({ ...form, content: e.target.value })}
                    placeholder="## Section Heading&#10;&#10;Write your structured Markdown article here..."
                    className="font-mono text-xs"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="blog-image">Featured Image URL</Label>
                    <Input
                      id="blog-image"
                      type="url"
                      value={form.featured_image}
                      onChange={(e) => setForm({ ...form, featured_image: e.target.value })}
                      placeholder="https://images.unsplash.com/..."
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="blog-image-alt">Featured Image Alt Text</Label>
                    <Input
                      id="blog-image-alt"
                      value={form.featured_image_alt}
                      onChange={(e) => setForm({ ...form, featured_image_alt: e.target.value })}
                      placeholder="Descriptive alt text for image SEO"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="blog-author">Author Name</Label>
                    <Input
                      id="blog-author"
                      value={form.author_name}
                      onChange={(e) => setForm({ ...form, author_name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="blog-author-role">Author Role</Label>
                    <Input
                      id="blog-author-role"
                      value={form.author_role}
                      onChange={(e) => setForm({ ...form, author_role: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="blog-tags">Tags (comma-separated)</Label>
                  <Input
                    id="blog-tags"
                    value={form.tagsText}
                    onChange={(e) => setForm({ ...form, tagsText: e.target.value })}
                    placeholder="MVP Development, AI Engineering, Laravel, React"
                  />
                </div>
              </>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5 sm:col-span-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="blog-meta-title">Meta Title (max 70 chars)</Label>
                      <span className="text-xs text-muted-foreground font-mono">
                        {form.meta_title.length}/70
                      </span>
                    </div>
                    <Input
                      id="blog-meta-title"
                      maxLength={70}
                      value={form.meta_title}
                      onChange={(e) => setForm({ ...form, meta_title: e.target.value })}
                      placeholder="Falls back to article title if left blank"
                    />
                  </div>

                  <div className="space-y-1.5 sm:col-span-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="blog-meta-desc">Meta Description (max 165 chars)</Label>
                      <span className="text-xs text-muted-foreground font-mono">
                        {form.meta_description.length}/165
                      </span>
                    </div>
                    <Textarea
                      id="blog-meta-desc"
                      maxLength={165}
                      rows={2}
                      value={form.meta_description}
                      onChange={(e) => setForm({ ...form, meta_description: e.target.value })}
                      placeholder="Falls back to excerpt if left blank"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="blog-canonical">Canonical URL (optional override)</Label>
                    <Input
                      id="blog-canonical"
                      type="url"
                      value={form.canonical_url}
                      onChange={(e) => setForm({ ...form, canonical_url: e.target.value })}
                      placeholder="https://zaptechnologies.online/blog/..."
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="blog-og-image">OG Image URL (1200×630)</Label>
                    <Input
                      id="blog-og-image"
                      type="url"
                      value={form.og_image}
                      onChange={(e) => setForm({ ...form, og_image: e.target.value })}
                      placeholder="Falls back to featured image"
                    />
                  </div>
                </div>

                {/* Key Takeaways */}
                <div className="space-y-2.5 pt-2 border-t border-border">
                  <div className="flex items-center justify-between">
                    <Label>Key Takeaways (3–5 bullet points for GEO/AEO)</Label>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setForm({ ...form, key_takeaways: [...form.key_takeaways, ""] })
                      }
                    >
                      <Plus className="w-3.5 h-3.5 mr-1" /> Add Point
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {form.key_takeaways.map((kt, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <Input
                          value={kt}
                          onChange={(e) => {
                            const next = [...form.key_takeaways];
                            next[idx] = e.target.value;
                            setForm({ ...form, key_takeaways: next });
                          }}
                          placeholder={`Takeaway #${idx + 1}`}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() =>
                            setForm({
                              ...form,
                              key_takeaways: form.key_takeaways.filter((_, i) => i !== idx),
                            })
                          }
                        >
                          <X className="w-4 h-4 text-muted-foreground" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* FAQs */}
                <div className="space-y-2.5 pt-2 border-t border-border">
                  <div className="flex items-center justify-between">
                    <Label>FAQs (Drives on-page Accordion + FAQPage JSON-LD)</Label>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setForm({
                          ...form,
                          faqs: [...form.faqs, { question: "", answer: "" }],
                        })
                      }
                    >
                      <Plus className="w-3.5 h-3.5 mr-1" /> Add FAQ
                    </Button>
                  </div>
                  {form.faqs.length === 0 ? (
                    <p className="text-xs text-muted-foreground">
                      No FAQs added yet. Add 3–4 buyer questions for stronger AEO/AI citation coverage.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {form.faqs.map((faq, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-xl border border-border bg-secondary/40 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-muted-foreground">
                              FAQ #{idx + 1}
                            </span>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="h-7 px-2 text-destructive"
                              onClick={() =>
                                setForm({
                                  ...form,
                                  faqs: form.faqs.filter((_, i) => i !== idx),
                                })
                              }
                            >
                              Remove
                            </Button>
                          </div>
                          <Input
                            value={faq.question}
                            onChange={(e) => {
                              const next = [...form.faqs];
                              next[idx] = { ...next[idx], question: e.target.value };
                              setForm({ ...form, faqs: next });
                            }}
                            placeholder="Question"
                          />
                          <Textarea
                            rows={2}
                            value={faq.answer}
                            onChange={(e) => {
                              const next = [...form.faqs];
                              next[idx] = { ...next[idx], answer: e.target.value };
                              setForm({ ...form, faqs: next });
                            }}
                            placeholder="Direct, factual answer"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
              <Button
                type="button"
                variant="outline"
                onClick={() => setEditorOpen(false)}
                disabled={isSaving}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSaving}
                className="bg-brand-navy hover:bg-brand-navy-mid text-white font-semibold"
              >
                {isSaving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                {editingPost ? "Save Changes" : "Create Post"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <Dialog open={Boolean(deletingPost)} onOpenChange={(open) => !open && setDeletingPost(null)}>
        <DialogContent className="max-w-md bg-card border-border">
          <DialogHeader>
            <DialogTitle>Delete Blog Post?</DialogTitle>
            <DialogDescription>
              This will permanently remove &ldquo;{deletingPost?.title}&rdquo; from the database.
              This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-3 mt-4">
            <Button
              variant="outline"
              onClick={() => setDeletingPost(null)}
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleConfirmDelete}
              disabled={isDeleting}
            >
              {isDeleting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Delete Post
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminBlogManager;

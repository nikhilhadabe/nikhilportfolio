import { IBlogRepository } from "../../../domain/repositories";
import { BlogPost } from "../../../domain/entities";
import { MOCK_BLOGS } from "../mockData";

export class MockBlogRepository implements IBlogRepository {
  private blogs: BlogPost[] = [...MOCK_BLOGS];

  async findAll(): Promise<BlogPost[]> {
    return this.blogs;
  }

  async findBySlug(slug: string): Promise<BlogPost | null> {
    return this.blogs.find(b => b.slug === slug) || null;
  }

  async create(data: Partial<BlogPost>): Promise<BlogPost> {
    const newBlog: BlogPost = {
      id: Date.now().toString(),
      title: data.title || "",
      slug: data.slug || (data.title || "").toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, ''),
      content: data.content || "",
      authorId: data.authorId || "admin",
      publishedAt: new Date().toISOString(),
      tags: data.tags || [],
      status: (data.status as "draft" | "published") || "published",
      category: data.category || "Technical",
      date: data.date,
    };
    this.blogs.push(newBlog);
    return newBlog;
  }

  async update(id: string, data: Partial<BlogPost>): Promise<BlogPost | null> {
    const index = this.blogs.findIndex(b => b.id === id);
    if (index === -1) return null;
    this.blogs[index] = { ...this.blogs[index], ...data };
    return this.blogs[index];
  }

  async delete(id: string): Promise<boolean> {
    const index = this.blogs.findIndex(b => b.id === id);
    if (index === -1) return false;
    this.blogs.splice(index, 1);
    return true;
  }
}

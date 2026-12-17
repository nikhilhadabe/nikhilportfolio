import fs from 'fs';
import path from 'path';
import { IBlogRepository } from "../../../domain/repositories";
import { BlogPost } from "../../../domain/entities";
import { MOCK_BLOGS } from "../mockData";

export class JsonBlogRepository implements IBlogRepository {
  private filePath: string;

  constructor() {
    this.filePath = path.join(process.cwd(), '../../data/blog.json');
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify(MOCK_BLOGS, null, 2));
    }
  }

  private async read(): Promise<BlogPost[]> {
    try {
      const data = fs.readFileSync(this.filePath, 'utf-8');
      return JSON.parse(data);
    } catch (err) {
      return [...MOCK_BLOGS];
    }
  }

  private async write(blogs: BlogPost[]): Promise<void> {
    fs.writeFileSync(this.filePath, JSON.stringify(blogs, null, 2));
  }

  async findAll(): Promise<BlogPost[]> {
    return this.read();
  }

  async findBySlug(slug: string): Promise<BlogPost | null> {
    const blogs = await this.read();
    return blogs.find(b => b.slug === slug) || null;
  }

  async create(data: Partial<BlogPost>): Promise<BlogPost> {
    const blogs = await this.read();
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
    blogs.push(newBlog);
    await this.write(blogs);
    return newBlog;
  }

  async update(id: string, data: Partial<BlogPost>): Promise<BlogPost | null> {
    const blogs = await this.read();
    const index = blogs.findIndex(b => b.id === id);
    if (index === -1) return null;
    blogs[index] = { ...blogs[index], ...data };
    await this.write(blogs);
    return blogs[index];
  }

  async delete(id: string): Promise<boolean> {
    const blogs = await this.read();
    const index = blogs.findIndex(b => b.id === id);
    if (index === -1) return false;
    blogs.splice(index, 1);
    await this.write(blogs);
    return true;
  }
}

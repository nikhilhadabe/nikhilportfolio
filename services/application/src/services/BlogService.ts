import { IBlogRepository } from '../../../domain/repositories';
import { BlogPost } from '../../../domain/entities';

export class BlogService {
  constructor(private blogRepository: IBlogRepository) {}

  async getAllPosts(): Promise<BlogPost[]> {
    return this.blogRepository.findAll();
  }

  async getPostBySlug(slug: string): Promise<BlogPost | null> {
    return this.blogRepository.findBySlug(slug);
  }

  async createPost(data: Partial<BlogPost>): Promise<BlogPost> {
    // Generate slug if not provided
    if (!data.slug && data.title) {
      data.slug = data.title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
    }
    return this.blogRepository.create(data);
  }

  async updatePost(id: string, data: Partial<BlogPost>): Promise<BlogPost | null> {
    return this.blogRepository.update(id, data);
  }

  async deletePost(id: string): Promise<boolean> {
    return this.blogRepository.delete(id);
  }
}

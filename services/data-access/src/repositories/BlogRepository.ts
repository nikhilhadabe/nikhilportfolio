import { BlogPostModel } from '../models/BlogPost';
import { IBlogRepository } from '../../../domain/repositories';
import { BlogPost } from '../../../domain/entities';

export class BlogRepository implements IBlogRepository {
  async findAll(): Promise<BlogPost[]> {
    const posts = await BlogPostModel.find().sort({ publishedAt: -1 });
    return posts as unknown as BlogPost[];
  }

  async findBySlug(slug: string): Promise<BlogPost | null> {
    const post = await BlogPostModel.findOne({ slug });
    return post as unknown as BlogPost | null;
  }

  async create(post: Partial<BlogPost>): Promise<BlogPost> {
    const newPost = new BlogPostModel(post);
    await newPost.save();
    return newPost as unknown as BlogPost;
  }

  async update(id: string, post: Partial<BlogPost>): Promise<BlogPost | null> {
    const updated = await BlogPostModel.findByIdAndUpdate(id, post, { new: true });
    return updated as unknown as BlogPost | null;
  }

  async delete(id: string): Promise<boolean> {
    const result = await BlogPostModel.findByIdAndDelete(id);
    return !!result;
  }
}

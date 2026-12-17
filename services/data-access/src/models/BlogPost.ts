import mongoose, { Schema, Document } from 'mongoose';

export interface IBlogPost extends Document {
  title: string;
  slug: string;
  content: string;
  authorId: string;
  tags: string[];
  publishedAt: Date;
  status: "draft" | "published";
  category: string;
  date: string;
  createdAt: Date;
  updatedAt: Date;
}

const BlogPostSchema: Schema = new Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  content: { type: String, required: true },
  authorId: { type: String, required: true },
  tags: [{ type: String }],
  publishedAt: { type: Date, default: Date.now },
  status: { type: String, enum: ["draft", "published"], default: "draft" },
  category: { type: String, default: "General" },
  date: { type: String },
}, { timestamps: true });

BlogPostSchema.index({ status: 1, publishedAt: -1 });
BlogPostSchema.index({ createdAt: -1 });
BlogPostSchema.index({ category: 1 });

export const BlogPostModel = mongoose.model<IBlogPost>('BlogPost', BlogPostSchema);

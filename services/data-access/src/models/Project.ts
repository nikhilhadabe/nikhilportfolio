import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  title: string;
  description: string;
  techStack: string[];
  imageUrl: string;
  githubUrl?: string;
  liveUrl?: string;
  content: string;
  category: "work" | "experiment";
  isFeatured: boolean;
  date: string;
  startDate: string;
  endDate: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  techStack: [{ type: String }],
  imageUrl: { type: String, default: '' },
  githubUrl: { type: String },
  liveUrl: { type: String },
  content: { type: String, default: '' },
  category: { type: String, enum: ["work", "experiment"], default: "work" },
  isFeatured: { type: Boolean, default: false },
  date: { type: String, default: '' },
  startDate: { type: String },
  endDate: { type: String },
  status: { type: String, default: "Completed" },
}, { timestamps: true });

ProjectSchema.index({ isFeatured: 1, category: 1 });
ProjectSchema.index({ createdAt: -1 });
ProjectSchema.index({ status: 1 });

export const ProjectModel = mongoose.model<IProject>('Project', ProjectSchema);

import mongoose, { Schema, Document } from 'mongoose';

export interface IResume extends Document {
  objective: string;
  educationTitle?: string;
  experienceTitle?: string;
  skillsTitle?: string;
  education: Array<{
    institution: string;
    degree: string;
    year: string;
  }>;
  experience: Array<{
    company: string;
    role: string;
    duration: string;
    description: string;
  }>;
  skills: Array<{
    name: string;
    level: number;
    category: string;
  }>;
  projectIds: mongoose.Types.ObjectId[];
}

const ResumeSchema: Schema = new Schema({
  objective: { type: String, required: true },
  educationTitle: { type: String, default: 'Education' },
  experienceTitle: { type: String, default: 'Professional Experience' },
  skillsTitle: { type: String, default: 'Technical Capabilities' },
  education: [{
    institution: String,
    degree: String,
    year: String
  }],
  experience: [{
    company: String,
    role: String,
    duration: String,
    description: String
  }],
  skills: [{
    name: String,
    level: Number,
    category: String
  }],
  projectIds: [{ type: Schema.Types.ObjectId, ref: 'Project' }]
}, { timestamps: true });

export const ResumeModel = mongoose.model<IResume>('Resume', ResumeSchema);

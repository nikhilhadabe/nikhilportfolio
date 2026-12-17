import mongoose, { Schema, Document } from 'mongoose';

export interface ISkill extends Document {
  name: string;
  level: number;
  category: string;
  icon?: string;
  isVisible: boolean;
  order: number;
}

const SkillSchema: Schema = new Schema({
  name: { type: String, required: true },
  level: { type: Number, default: 0 },
  category: { type: String, default: 'General' },
  icon: { type: String },
  isVisible: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
}, { timestamps: true });

export const SkillModel = mongoose.model<ISkill>('Skill', SkillSchema);

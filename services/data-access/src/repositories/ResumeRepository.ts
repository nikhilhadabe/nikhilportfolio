import { ResumeModel } from '../models/Resume';
import { IResumeRepository } from '../../../domain/repositories';
import { Resume } from '../../../domain/entities';

export class ResumeRepository implements IResumeRepository {
  async findOne(): Promise<Resume | null> {
    const resume = await ResumeModel.findOne();
    return resume as unknown as Resume | null;
  }

  async update(resumeData: Partial<Resume>): Promise<Resume> {
    const existing = await ResumeModel.findOne();
    if (existing) {
      Object.assign(existing, resumeData);
      await existing.save();
      return existing as unknown as Resume;
    } else {
      const newResume = new ResumeModel(resumeData);
      await newResume.save();
      return newResume as unknown as Resume;
    }
  }
}

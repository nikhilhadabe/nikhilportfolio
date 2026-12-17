import fs from 'fs';
import path from 'path';
import { IResumeRepository } from '../../../domain/repositories';
import { Resume } from '../../../domain/entities';

export class JsonResumeRepository implements IResumeRepository {
  private filePath: string;
  private defaultResume: Resume = {
    id: 'res-1',
    userId: 'user-1',
    objective: 'Passionate Full-Stack Developer with expertise in AI and modern web architectures.',
    experienceTitle: 'Professional Experience',
    educationTitle: 'Education',
    skillsTitle: 'Technical Capabilities',
    education: [],
    experience: [],
    skills: [],
    projects: []
  };

  constructor() {
    this.filePath = path.join(process.cwd(), '../../data/resume.json');
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify(this.defaultResume, null, 2));
    }
  }

  async findOne(): Promise<Resume | null> {
    try {
      const data = fs.readFileSync(this.filePath, 'utf-8');
      return JSON.parse(data);
    } catch (err) {
      return this.defaultResume;
    }
  }

  async update(resumeData: Partial<Resume>): Promise<Resume> {
    const current = await this.findOne() || this.defaultResume;
    const { __typename, ...sanitized } = resumeData as any;
    const updated = { ...current, ...sanitized };
    fs.writeFileSync(this.filePath, JSON.stringify(updated, null, 2));
    return updated;
  }
}

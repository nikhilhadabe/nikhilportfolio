import { IResumeRepository } from '../../../domain/repositories';
import { Resume } from '../../../domain/entities';

export class MockResumeRepository implements IResumeRepository {
  private resume: Resume = {
    id: 'res-1',
    userId: 'user-1',
    objective: 'Initial System Objective',
    experienceTitle: 'Professional Experience',
    educationTitle: 'Education',
    skillsTitle: 'Technical Capabilities',
    education: [],
    experience: [],
    skills: [],
    projects: []
  };

  async findOne(): Promise<Resume | null> {
    return this.resume;
  }

  async update(resumeData: Partial<Resume>): Promise<Resume> {
    this.resume = { ...this.resume, ...resumeData };
    return this.resume;
  }
}

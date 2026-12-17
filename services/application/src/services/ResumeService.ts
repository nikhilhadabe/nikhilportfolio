import { AIService } from './AIService';
import { Resume, Experience } from '../../../domain/entities';

export class ResumeService {
  constructor(private aiService: AIService) {}

  async generateOptimizedBulletPoints(experience: Experience): Promise<string[]> {
    const rawContent = experience.description.join(". ");
    const optimized = await this.aiService.optimizeResume(rawContent);
    return optimized.split(". ").filter(Boolean);
  }

  async enhanceResume(resume: Partial<Resume>): Promise<Partial<Resume>> {
    const objective = await this.aiService.optimizeResume(resume.objective || "");
    const experience = await Promise.all((resume.experience || []).map(async exp => ({
      ...exp,
      description: (await this.aiService.optimizeResume(exp.description.join(". "))).split(". ").filter(Boolean)
    })));

    return {
      ...resume,
      objective,
      experience
    };
  }

  async createResumePDF(resume: Resume): Promise<string> {
    return `/generated/resume_${resume.id}.pdf`;
  }
}

import { IProjectRepository } from '../../../domain/repositories';
import { Project } from '../../../domain/entities';

export class ProjectService {
  constructor(private projectRepository: IProjectRepository) {}

  async getAllProjects(): Promise<Project[]> {
    return this.projectRepository.findAll();
  }

  async getProjectById(id: string): Promise<Project | null> {
    return this.projectRepository.findById(id);
  }

  async createProject(data: Partial<Project>): Promise<Project> {
    return this.projectRepository.create(data);
  }

  async updateProject(id: string, data: Partial<Project>): Promise<Project | null> {
    return this.projectRepository.update(id, data);
  }

  async deleteProject(id: string): Promise<boolean> {
    return this.projectRepository.delete(id);
  }
}

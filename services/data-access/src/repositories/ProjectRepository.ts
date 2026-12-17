import { ProjectModel } from '../models/Project';
import { IProjectRepository } from '../../../domain/repositories';
import { Project } from '../../../domain/entities';

export class ProjectRepository implements IProjectRepository {
  async findAll(): Promise<Project[]> {
    const projects = await ProjectModel.find().sort({ createdAt: -1 });
    return projects as unknown as Project[];
  }

  async findById(id: string): Promise<Project | null> {
    const project = await ProjectModel.findById(id);
    return project as unknown as Project | null;
  }

  async create(project: Partial<Project>): Promise<Project> {
    const newProject = new ProjectModel(project);
    await newProject.save();
    return newProject as unknown as Project;
  }

  async update(id: string, project: Partial<Project>): Promise<Project | null> {
    const updated = await ProjectModel.findByIdAndUpdate(id, project, { new: true });
    return updated as unknown as Project | null;
  }

  async delete(id: string): Promise<boolean> {
    const result = await ProjectModel.findByIdAndDelete(id);
    return !!result;
  }
}

import { IProjectRepository } from "../../../domain/repositories";
import { Project } from "../../../domain/entities";
import { MOCK_PROJECTS } from "../mockData";

export class MockProjectRepository implements IProjectRepository {
  private projects: Project[] = [...MOCK_PROJECTS];

  async findAll(): Promise<Project[]> {
    return this.projects;
  }

  async findById(id: string): Promise<Project | null> {
    return this.projects.find(p => p.id === id) || null;
  }

  async create(project: Partial<Project>): Promise<Project> {
    const newProject: Project = {
      id: Date.now().toString(),
      title: project.title || "",
      description: project.description || "",
      techStack: project.techStack || [],
      imageUrl: project.imageUrl || "",
      githubUrl: project.githubUrl,
      liveUrl: project.liveUrl,
      content: project.content || "",
      category: (project.category as "work" | "experiment") || "work",
      isFeatured: project.isFeatured || false,
      date: project.date || "",
      startDate: project.startDate || "",
      endDate: project.endDate || "",
      status: project.status || "Completed",
    };
    this.projects.push(newProject);
    return newProject;
  }

  async update(id: string, data: Partial<Project>): Promise<Project | null> {
    const index = this.projects.findIndex(p => p.id === id);
    if (index === -1) return null;
    this.projects[index] = { ...this.projects[index], ...data };
    return this.projects[index];
  }

  async delete(id: string): Promise<boolean> {
    const index = this.projects.findIndex(p => p.id === id);
    if (index === -1) return false;
    this.projects.splice(index, 1);
    return true;
  }
}

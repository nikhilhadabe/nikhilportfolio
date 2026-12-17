import fs from 'fs';
import path from 'path';
import { IProjectRepository } from "../../../domain/repositories";
import { Project } from "../../../domain/entities";
import { MOCK_PROJECTS } from "../mockData";

export class JsonProjectRepository implements IProjectRepository {
  private filePath: string;

  constructor() {
    this.filePath = path.join(process.cwd(), '../../data/projects.json');
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify(MOCK_PROJECTS, null, 2));
    }
  }

  private async read(): Promise<Project[]> {
    try {
      const data = fs.readFileSync(this.filePath, 'utf-8');
      return JSON.parse(data);
    } catch (err) {
      return [...MOCK_PROJECTS];
    }
  }

  private async write(projects: Project[]): Promise<void> {
    fs.writeFileSync(this.filePath, JSON.stringify(projects, null, 2));
  }

  async findAll(): Promise<Project[]> {
    return this.read();
  }

  async findById(id: string): Promise<Project | null> {
    const projects = await this.read();
    return projects.find(p => p.id === id) || null;
  }

  async create(project: Partial<Project>): Promise<Project> {
    const projects = await this.read();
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
      date: project.date || new Date().toISOString(),
      startDate: project.startDate || "",
      endDate: project.endDate || "",
      status: project.status || "Completed"
    };
    projects.push(newProject);
    await this.write(projects);
    return newProject;
  }

  async update(id: string, data: Partial<Project>): Promise<Project | null> {
    const projects = await this.read();
    const index = projects.findIndex(p => p.id === id);
    if (index === -1) return null;
    projects[index] = { ...projects[index], ...data };
    await this.write(projects);
    return projects[index];
  }

  async delete(id: string): Promise<boolean> {
    const projects = await this.read();
    const index = projects.findIndex(p => p.id === id);
    if (index === -1) return false;
    projects.splice(index, 1);
    await this.write(projects);
    return true;
  }
}

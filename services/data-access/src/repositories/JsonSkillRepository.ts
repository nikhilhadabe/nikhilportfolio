import fs from 'fs';
import path from 'path';
import { ISkillRepository } from "../../../domain/repositories";
import { Skill } from "../../../domain/entities";
import { MOCK_SKILLS } from "../mockData";

export class JsonSkillRepository implements ISkillRepository {
  private filePath: string;

  constructor() {
    this.filePath = path.join(process.cwd(), '../../data/skills.json');
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify(MOCK_SKILLS, null, 2));
    }
  }

  private async read(): Promise<Skill[]> {
    try {
      const data = fs.readFileSync(this.filePath, 'utf-8');
      return JSON.parse(data);
    } catch (err) {
      return [...MOCK_SKILLS];
    }
  }

  private async write(skills: Skill[]): Promise<void> {
    fs.writeFileSync(this.filePath, JSON.stringify(skills, null, 2));
  }

  async findAll(): Promise<Skill[]> {
    const rawSkills = await this.read();
    const skills = rawSkills.map(s => ({
      ...s,
      showOnPortfolio: s.showOnPortfolio !== undefined ? s.showOnPortfolio : (s.isVisible !== undefined ? s.isVisible : true),
      showOnResume: s.showOnResume !== undefined ? s.showOnResume : false,
    }));
    return skills.sort((a, b) => (a.order || 0) - (b.order || 0));
  }

  async findById(id: string): Promise<Skill | null> {
    const skills = await this.read();
    return skills.find(s => s.id === id) || null;
  }

  async create(skill: Partial<Skill>): Promise<Skill> {
    const skills = await this.read();
    const newSkill: Skill = {
      id: Date.now().toString(),
      name: skill.name || "New Skill",
      level: skill.level || 0,
      category: skill.category || "General",
      icon: skill.icon || "",
      isVisible: skill.isVisible !== undefined ? skill.isVisible : true,
      showOnPortfolio: skill.showOnPortfolio !== undefined ? skill.showOnPortfolio : (skill.isVisible !== undefined ? skill.isVisible : true),
      showOnResume: skill.showOnResume !== undefined ? skill.showOnResume : false,
      order: skill.order || skills.length + 1
    };
    skills.push(newSkill);
    await this.write(skills);
    return newSkill;
  }

  async update(id: string, data: Partial<Skill>): Promise<Skill | null> {
    const skills = await this.read();
    const index = skills.findIndex(s => s.id === id);
    if (index === -1) return null;
    skills[index] = { ...skills[index], ...data };
    await this.write(skills);
    return skills[index];
  }

  async delete(id: string): Promise<boolean> {
    const skills = await this.read();
    const index = skills.findIndex(s => s.id === id);
    if (index === -1) return false;
    skills.splice(index, 1);
    await this.write(skills);
    return true;
  }
}

import { SkillModel } from '../models/Skill';
import { ISkillRepository } from '../../../domain/repositories';
import { Skill } from '../../../domain/entities';

export class SkillRepository implements ISkillRepository {
  async findAll(): Promise<Skill[]> {
    const skills = await SkillModel.find().sort({ order: 1, name: 1 });
    return skills as unknown as Skill[];
  }

  async findById(id: string): Promise<Skill | null> {
    const skill = await SkillModel.findById(id);
    return skill as unknown as Skill | null;
  }

  async create(skill: Partial<Skill>): Promise<Skill> {
    const newSkill = new SkillModel(skill);
    await newSkill.save();
    return newSkill as unknown as Skill;
  }

  async update(id: string, skill: Partial<Skill>): Promise<Skill | null> {
    const updated = await SkillModel.findByIdAndUpdate(id, skill, { new: true });
    return updated as unknown as Skill | null;
  }

  async delete(id: string): Promise<boolean> {
    const result = await SkillModel.findByIdAndDelete(id);
    return !!result;
  }
}

import { Project, BlogPost, Message, User, Skill } from './entities';

export interface IProjectRepository {
  findAll(): Promise<Project[]>;
  findById(id: string): Promise<Project | null>;
  create(project: Partial<Project>): Promise<Project>;
  update(id: string, project: Partial<Project>): Promise<Project | null>;
  delete(id: string): Promise<boolean>;
}

export interface IBlogRepository {
  findAll(): Promise<BlogPost[]>;
  findBySlug(slug: string): Promise<BlogPost | null>;
  create(post: Partial<BlogPost>): Promise<BlogPost>;
  update(id: string, post: Partial<BlogPost>): Promise<BlogPost | null>;
  delete(id: string): Promise<boolean>;
}

export interface IMessageRepository {
  findAll(): Promise<Message[]>;
  create(message: Partial<Message>): Promise<Message>;
  update(id: string, message: Partial<Message>): Promise<Message | null>;
}

export interface ISkillRepository {
  findAll(): Promise<Skill[]>;
  findById(id: string): Promise<Skill | null>;
  create(skill: Partial<Skill>): Promise<Skill>;
  update(id: string, skill: Partial<Skill>): Promise<Skill | null>;
  delete(id: string): Promise<boolean>;
}

export interface IUserRepository {
  findByEmail(email: string): Promise<User | null>;
  update(id: string, user: Partial<User>): Promise<User | null>;
}

export interface IResumeRepository {
  findOne(): Promise<Resume | null>;
  update(resume: Partial<Resume>): Promise<Resume>;
}

import { Resume } from './entities';

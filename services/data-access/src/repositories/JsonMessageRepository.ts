import fs from 'fs';
import path from 'path';
import { IMessageRepository } from '../../../domain/repositories';

// Pure interface to avoid Mongoose model loading
export interface Message {
  id: string;
  senderName: string;
  senderEmail: string;
  text: string;
  aiResponse: string;
  createdAt: string;
}

export class JsonMessageRepository implements IMessageRepository {
  private filePath: string;

  constructor() {
    this.filePath = path.join(process.cwd(), '../../data/messages.json');
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify([]));
    }
  }

  private readData(): Message[] {
    const data = fs.readFileSync(this.filePath, 'utf-8');
    return JSON.parse(data);
  }

  private writeData(data: Message[]) {
    fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
  }

  async findAll(): Promise<Message[]> {
    return this.readData().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async create(message: Partial<Message>): Promise<Message> {
    const data = this.readData();
    const newMessage = {
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      ...message
    } as Message;
    
    data.push(newMessage);
    this.writeData(data);
    return newMessage;
  }

  async update(id: string, message: Partial<Message>): Promise<Message | null> {
    const data = this.readData();
    const index = data.findIndex(m => m.id === id);
    if (index === -1) return null;
    
    data[index] = { ...data[index], ...message };
    this.writeData(data);
    return data[index];
  }
}

import fs from 'fs';
import path from 'path';
import { IContactRepository } from './ContactRepository';
import { IContactMessage } from '../models/ContactMessage';

export class JsonContactRepository implements IContactRepository {
  private filePath: string;

  constructor() {
    this.filePath = path.join(process.cwd(), '../../data/contact_messages.json');
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify([], null, 2));
    }
  }

  private async read(): Promise<IContactMessage[]> {
    try {
      const data = fs.readFileSync(this.filePath, 'utf-8');
      return JSON.parse(data);
    } catch (err) {
      return [];
    }
  }

  private async write(messages: IContactMessage[]): Promise<void> {
    fs.writeFileSync(this.filePath, JSON.stringify(messages, null, 2));
  }

  async getMessages(): Promise<IContactMessage[]> {
    const messages = await this.read();
    return messages
      .filter((m: any) => m && typeof m.name === 'string' && typeof m.message === 'string')
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async sendMessage(name: string, email: string, message: string): Promise<IContactMessage> {
    const messages = await this.read();
    const newMsg = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      message,
      status: "Unread",
      createdAt: new Date(),
    } as unknown as IContactMessage;
    
    messages.unshift(newMsg);
    await this.write(messages);
    return newMsg;
  }

  async markAsRead(id: string): Promise<IContactMessage> {
    const messages = await this.read();
    const index = messages.findIndex(m => m.id === id);
    if (index === -1) throw new Error("Message not found");
    messages[index].status = "Read";
    await this.write(messages);
    return messages[index];
  }

  async deleteMessage(id: string): Promise<boolean> {
    const messages = await this.read();
    const initialLength = messages.length;
    const filtered = messages.filter(m => m.id !== id);
    await this.write(filtered);
    return filtered.length < initialLength;
  }
}

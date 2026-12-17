import { IContactRepository } from './ContactRepository';
import { IContactMessage } from '../models/ContactMessage';

export class MockContactRepository implements IContactRepository {
  private messages: IContactMessage[] = [
    {
      id: "mock1",
      name: "Alice Investor",
      email: "alice@example.com",
      message: "Hello Nikhil! We'd love to chat about a potential UI/UX consulting contract. Let us know your availability next week.",
      status: "Unread",
      createdAt: new Date(),
    } as unknown as IContactMessage
  ];

  async getMessages(): Promise<IContactMessage[]> {
    return this.messages.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async sendMessage(name: string, email: string, message: string): Promise<IContactMessage> {
    const newMsg = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      message,
      status: "Unread",
      createdAt: new Date(),
    } as unknown as IContactMessage;
    
    this.messages.unshift(newMsg);
    return newMsg;
  }

  async markAsRead(id: string): Promise<IContactMessage> {
    const msg = this.messages.find(m => m.id === id);
    if (!msg) throw new Error("Message not found");
    msg.status = "Read";
    return msg;
  }

  async deleteMessage(id: string): Promise<boolean> {
    const initLen = this.messages.length;
    this.messages = this.messages.filter(m => m.id !== id);
    return this.messages.length < initLen;
  }
}

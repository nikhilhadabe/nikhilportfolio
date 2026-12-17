import { IContactRepository } from '../../../data-access/src/repositories/ContactRepository';
import { IContactMessage } from '../../../data-access/src/models/ContactMessage';

export class ContactService {
  constructor(private contactRepo: IContactRepository) {}

  async getMessages(): Promise<IContactMessage[]> {
    return this.contactRepo.getMessages();
  }

  async sendMessage(name: string, email: string, message: string): Promise<IContactMessage> {
    if (!name || !email || !message) {
      throw new Error("Name, email, and message are required fields.");
    }
    return this.contactRepo.sendMessage(name, email, message);
  }

  async markAsRead(id: string): Promise<IContactMessage> {
    return this.contactRepo.markAsRead(id);
  }

  async deleteMessage(id: string): Promise<boolean> {
    return this.contactRepo.deleteMessage(id);
  }
}

import { ContactMessageModel, IContactMessage } from '../models/ContactMessage';

export interface IContactRepository {
  getMessages(): Promise<IContactMessage[]>;
  sendMessage(name: string, email: string, message: string): Promise<IContactMessage>;
  markAsRead(id: string): Promise<IContactMessage>;
  deleteMessage(id: string): Promise<boolean>;
}

export class ContactRepository implements IContactRepository {
  async getMessages(): Promise<IContactMessage[]> {
    return ContactMessageModel.find().sort({ createdAt: -1 });
  }

  async sendMessage(name: string, email: string, message: string): Promise<IContactMessage> {
    const newMessage = new ContactMessageModel({ name, email, message });
    return newMessage.save();
  }

  async markAsRead(id: string): Promise<IContactMessage> {
    const msg = await ContactMessageModel.findByIdAndUpdate(id, { status: 'Read' }, { new: true });
    if (!msg) throw new Error('Message not found');
    return msg;
  }

  async deleteMessage(id: string): Promise<boolean> {
    const result = await ContactMessageModel.findByIdAndDelete(id);
    return !!result;
  }
}

import { MessageModel } from '../models/Message';
import { IMessageRepository } from '../../../domain/repositories';
import { Message } from '../../../domain/entities';

export class MessageRepository implements IMessageRepository {
  async findAll(): Promise<Message[]> {
    const messages = await MessageModel.find().sort({ createdAt: -1 });
    return messages as unknown as Message[];
  }

  async create(message: Partial<Message>): Promise<Message> {
    const newMessage = new MessageModel(message);
    await newMessage.save();
    return newMessage as unknown as Message;
  }

  async update(id: string, message: Partial<Message>): Promise<Message | null> {
    const updated = await MessageModel.findByIdAndUpdate(id, message, { new: true });
    return updated as unknown as Message | null;
  }
}

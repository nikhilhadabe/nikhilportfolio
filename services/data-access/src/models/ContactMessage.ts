import mongoose, { Schema, Document } from 'mongoose';

export interface IContactMessage extends Document {
  name: string;
  email: string;
  message: string;
  status: 'Unread' | 'Read' | 'Archived';
  createdAt: Date;
}

const ContactMessageSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  status: { type: String, enum: ['Unread', 'Read', 'Archived'], default: 'Unread' },
  createdAt: { type: Date, default: Date.now },
});

export const ContactMessageModel = mongoose.model<IContactMessage>('ContactMessage', ContactMessageSchema);

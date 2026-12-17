import mongoose, { Schema, Document } from 'mongoose';

export interface IMessage extends Document {
  senderName: string;
  senderEmail: string;
  text: string;
  aiResponse?: string;
  createdAt: Date;
}

const MessageSchema: Schema = new Schema({
  senderName: { type: String, required: true },
  senderEmail: { type: String, required: true },
  text: { type: String, required: true },
  aiResponse: { type: String },
}, { timestamps: true });

export const MessageModel = mongoose.model<IMessage>('Message', MessageSchema);

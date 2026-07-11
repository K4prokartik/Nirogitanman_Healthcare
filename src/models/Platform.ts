import mongoose, { Schema, type Document } from 'mongoose';

export interface IHealthRecord extends Document {
  userId: string;
  familyProfileId?: string;
  title: string;
  category: 'lab_report' | 'prescription' | 'imaging' | 'discharge_summary' | 'other';
  documentUrl?: string;
  notes?: string;
  recordedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface IVital extends Document {
  userId: string;
  familyProfileId?: string;
  type: 'blood_pressure' | 'heart_rate' | 'blood_glucose' | 'temperature' | 'oxygen_saturation' | 'weight' | 'height';
  value: number;
  secondaryValue?: number;
  unit: string;
  measuredAt: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IReview extends Document {
  patientId: string;
  doctorId: string;
  rating: number;
  comment?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IFamilyProfile extends Document {
  ownerId: string;
  name: string;
  relationship: string;
  dateOfBirth?: Date;
  bloodGroup?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface INotification extends Document {
  userId: string;
  title: string;
  message: string;
  type: 'system' | 'consultation' | 'medicine' | 'payment' | 'chat';
  readAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface IChatThread extends Document {
  participantIds: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface IChatMessage extends Document {
  threadId: string;
  senderId: string;
  message: string;
  readAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface IPaymentOrder extends Document {
  userId: string;
  amount: number;
  currency: string;
  purpose: 'subscription' | 'consultation';
  consultationId?: string;
  provider: 'razorpay';
  providerOrderId?: string;
  status: 'created' | 'paid' | 'failed';
  createdAt: Date;
  updatedAt: Date;
}

export interface IVideoSession extends Document {
  consultationId: string;
  patientId: string;
  doctorId: string;
  provider: string;
  joinUrl: string;
  hostUrl?: string;
  startsAt: Date;
  expiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const HealthRecordSchema = new Schema<IHealthRecord>({
  userId: { type: String, required: true, index: true },
  familyProfileId: { type: String, index: true },
  title: { type: String, required: true, trim: true },
  category: { type: String, enum: ['lab_report', 'prescription', 'imaging', 'discharge_summary', 'other'], default: 'other', index: true },
  documentUrl: { type: String, trim: true },
  notes: { type: String, trim: true },
  recordedAt: { type: Date, default: Date.now, index: true },
}, { timestamps: true });

const VitalSchema = new Schema<IVital>({
  userId: { type: String, required: true, index: true },
  familyProfileId: { type: String, index: true },
  type: { type: String, enum: ['blood_pressure', 'heart_rate', 'blood_glucose', 'temperature', 'oxygen_saturation', 'weight', 'height'], required: true, index: true },
  value: { type: Number, required: true },
  secondaryValue: Number,
  unit: { type: String, required: true, trim: true },
  measuredAt: { type: Date, default: Date.now, index: true },
  notes: { type: String, trim: true },
}, { timestamps: true });

const ReviewSchema = new Schema<IReview>({
  patientId: { type: String, required: true, index: true },
  doctorId: { type: String, required: true, index: true },
  rating: { type: Number, min: 1, max: 5, required: true },
  comment: { type: String, trim: true },
}, { timestamps: true });

ReviewSchema.index({ patientId: 1, doctorId: 1 }, { unique: true });

const FamilyProfileSchema = new Schema<IFamilyProfile>({
  ownerId: { type: String, required: true, index: true },
  name: { type: String, required: true, trim: true },
  relationship: { type: String, required: true, trim: true },
  dateOfBirth: Date,
  bloodGroup: { type: String, trim: true },
  notes: { type: String, trim: true },
}, { timestamps: true });

const NotificationSchema = new Schema<INotification>({
  userId: { type: String, required: true, index: true },
  title: { type: String, required: true, trim: true },
  message: { type: String, required: true, trim: true },
  type: { type: String, enum: ['system', 'consultation', 'medicine', 'payment', 'chat'], default: 'system', index: true },
  readAt: Date,
}, { timestamps: true });

const ChatThreadSchema = new Schema<IChatThread>({
  participantIds: [{ type: String, required: true, index: true }],
}, { timestamps: true });

ChatThreadSchema.index({ participantIds: 1 });

const ChatMessageSchema = new Schema<IChatMessage>({
  threadId: { type: String, required: true, index: true },
  senderId: { type: String, required: true, index: true },
  message: { type: String, required: true, trim: true },
  readAt: Date,
}, { timestamps: true });

const PaymentOrderSchema = new Schema<IPaymentOrder>({
  userId: { type: String, required: true, index: true },
  amount: { type: Number, required: true },
  currency: { type: String, required: true, default: 'INR' },
  purpose: { type: String, enum: ['subscription', 'consultation'], required: true },
  consultationId: { type: String, index: true },
  provider: { type: String, enum: ['razorpay'], default: 'razorpay' },
  providerOrderId: { type: String, trim: true, index: true },
  status: { type: String, enum: ['created', 'paid', 'failed'], default: 'created', index: true },
}, { timestamps: true });

const VideoSessionSchema = new Schema<IVideoSession>({
  consultationId: { type: String, required: true, index: true },
  patientId: { type: String, required: true, index: true },
  doctorId: { type: String, required: true, index: true },
  provider: { type: String, required: true, trim: true },
  joinUrl: { type: String, required: true, trim: true },
  hostUrl: { type: String, trim: true },
  startsAt: { type: Date, required: true, index: true },
  expiresAt: Date,
}, { timestamps: true });

HealthRecordSchema.index({ userId: 1, recordedAt: -1 });
VitalSchema.index({ userId: 1, measuredAt: -1 });
NotificationSchema.index({ userId: 1, createdAt: -1 });
ChatMessageSchema.index({ threadId: 1, createdAt: 1 });

export const HealthRecord = mongoose.models.HealthRecord || mongoose.model<IHealthRecord>('HealthRecord', HealthRecordSchema);
export const Vital = mongoose.models.Vital || mongoose.model<IVital>('Vital', VitalSchema);
export const Review = mongoose.models.Review || mongoose.model<IReview>('Review', ReviewSchema);
export const FamilyProfile = mongoose.models.FamilyProfile || mongoose.model<IFamilyProfile>('FamilyProfile', FamilyProfileSchema);
export const Notification = mongoose.models.Notification || mongoose.model<INotification>('Notification', NotificationSchema);
export const ChatThread = mongoose.models.ChatThread || mongoose.model<IChatThread>('ChatThread', ChatThreadSchema);
export const ChatMessage = mongoose.models.ChatMessage || mongoose.model<IChatMessage>('ChatMessage', ChatMessageSchema);
export const PaymentOrder = mongoose.models.PaymentOrder || mongoose.model<IPaymentOrder>('PaymentOrder', PaymentOrderSchema);
export const VideoSession = mongoose.models.VideoSession || mongoose.model<IVideoSession>('VideoSession', VideoSessionSchema);

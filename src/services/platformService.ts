import { ApiError } from '@/lib/api';
import { connectDB } from '@/lib/db';
import type { IUser } from '@/models/User';
import { User } from '@/models/User';
import { Consultation } from '@/models/Consultation';
import {
  ChatMessage,
  ChatThread,
  FamilyProfile,
  HealthRecord,
  Notification,
  PaymentOrder,
  Review,
  VideoSession,
  Vital,
} from '@/models/Platform';
import type {
  FamilyProfileInput,
  HealthRecordInput,
  NotificationInput,
  PaymentOrderInput,
  ReviewInput,
  VitalInput,
} from '@/lib/validators';
import { isDoctorRole, type UserRole } from '@/lib/roles';
import { isLocalAuthFallbackEnabled, isLocalUserId } from '@/lib/localAuth';

type DocLike = {
  _id: { toString(): string };
  createdAt?: Date;
  updatedAt?: Date;
  [key: string]: unknown;
};

type DTO = Record<string, unknown> & { id: string; createdAt?: string; updatedAt?: string };

function toDTO<T extends DocLike>(doc: T): DTO {
  const obj = typeof doc.toObject === 'function' ? doc.toObject() as DocLike : doc;
  return {
    ...obj,
    id: obj._id.toString(),
    _id: undefined,
    __v: undefined,
    createdAt: obj.createdAt?.toISOString(),
    updatedAt: obj.updatedAt?.toISOString(),
  };
}

function userId(user: IUser) {
  return user._id.toString();
}

function isLocalUser(user: IUser) {
  return isLocalUserId(userId(user));
}

function requireConfiguredPersistence(user: IUser) {
  if (isLocalUser(user)) {
    throw new ApiError('Configure MongoDB to use this feature', 503, 'SERVICE_UNAVAILABLE');
  }
}

export async function searchDoctors(query: string, specialty?: string) {
  if (isLocalAuthFallbackEnabled()) return [];
  await connectDB();
  const filters: Record<string, unknown>[] = [
    { name: { $regex: query, $options: 'i' } },
    { email: { $regex: query, $options: 'i' } },
  ];

  if (specialty) {
    filters.push({ specialty: { $regex: specialty, $options: 'i' } });
  }

  const doctors = await User.find({
    role: 'doctor',
    ...(query || specialty ? { $or: filters } : {}),
  }).sort({ name: 1 }).limit(50).exec();

  return doctors.map((doctor) => ({
    id: doctor._id.toString(),
    name: doctor.name,
    email: doctor.email,
    image: doctor.image,
    role: doctor.role,
  }));
}

export async function listHealthRecords(user: IUser) {
  if (isLocalUser(user)) return [];
  await connectDB();
  const records = await HealthRecord.find({ userId: userId(user) }).sort({ recordedAt: -1 }).exec();
  return records.map(toDTO);
}

export async function createHealthRecord(user: IUser, input: HealthRecordInput) {
  requireConfiguredPersistence(user);
  await connectDB();
  const record = await HealthRecord.create({
    ...input,
    userId: userId(user),
    recordedAt: input.recordedAt ?? new Date(),
  });
  return toDTO(record);
}

export async function listVitals(user: IUser) {
  if (isLocalUser(user)) return [];
  await connectDB();
  const vitals = await Vital.find({ userId: userId(user) }).sort({ measuredAt: -1 }).exec();
  return vitals.map(toDTO);
}

export async function createVital(user: IUser, input: VitalInput) {
  requireConfiguredPersistence(user);
  await connectDB();
  const vital = await Vital.create({
    ...input,
    userId: userId(user),
    measuredAt: input.measuredAt ?? new Date(),
  });
  return toDTO(vital);
}

export async function listReviewsForDoctor(doctorId: string) {
  if (isLocalAuthFallbackEnabled()) return [];
  await connectDB();
  const reviews = await Review.find({ doctorId }).sort({ createdAt: -1 }).exec();
  return reviews.map(toDTO);
}

export async function upsertDoctorReview(user: IUser, input: ReviewInput) {
  requireConfiguredPersistence(user);
  await connectDB();
  const doctor = await User.findOne({ _id: input.doctorId, role: 'doctor' }).exec();
  if (!doctor) throw new ApiError('Doctor not found', 404, 'NOT_FOUND');

  const review = await Review.findOneAndUpdate(
    { patientId: userId(user), doctorId: input.doctorId },
    { $set: { rating: input.rating, comment: input.comment } },
    { upsert: true, new: true, runValidators: true },
  ).exec();

  if (!review) throw new ApiError('Unable to save review', 500);
  return toDTO(review);
}

export async function listFamilyProfiles(user: IUser) {
  if (isLocalUser(user)) return [];
  await connectDB();
  const profiles = await FamilyProfile.find({ ownerId: userId(user) }).sort({ createdAt: -1 }).exec();
  return profiles.map(toDTO);
}

export async function createFamilyProfile(user: IUser, input: FamilyProfileInput) {
  requireConfiguredPersistence(user);
  await connectDB();
  const profile = await FamilyProfile.create({ ...input, ownerId: userId(user) });
  return toDTO(profile);
}

export async function listNotifications(user: IUser) {
  if (isLocalUser(user)) return [];
  await connectDB();
  const notifications = await Notification.find({ userId: userId(user) }).sort({ createdAt: -1 }).limit(100).exec();
  return notifications.map(toDTO);
}

export async function createNotificationForUser(user: IUser, input: NotificationInput) {
  requireConfiguredPersistence(user);
  await connectDB();
  const targetUserId = input.userId ?? userId(user);
  if (targetUserId !== userId(user) && user.role !== 'admin') {
    throw new ApiError('Only admins can create notifications for other users', 403, 'FORBIDDEN');
  }

  const targetUser = await User.findById(targetUserId).exec();
  if (!targetUser) throw new ApiError('Notification recipient not found', 404, 'NOT_FOUND');

  const notification = await Notification.create({
    userId: targetUserId,
    title: input.title,
    message: input.message,
    type: input.type,
  });

  await sendEmailNotification(targetUser.email, input.title, input.message);
  return toDTO(notification);
}

async function sendEmailNotification(to: string, title: string, message: string) {
  const providerUrl = process.env.EMAIL_PROVIDER_URL;
  const apiKey = process.env.EMAIL_PROVIDER_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!providerUrl || !apiKey || !from) return;

  const response = await fetch(new URL('/send', providerUrl), {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ from, to, subject: title, text: message }),
  });

  if (!response.ok) {
    throw new ApiError('Email notification delivery failed', 502, 'SERVICE_UNAVAILABLE');
  }
}

export async function markNotificationRead(user: IUser, id: string) {
  requireConfiguredPersistence(user);
  await connectDB();
  const notification = await Notification.findOneAndUpdate(
    { _id: id, userId: userId(user) },
    { $set: { readAt: new Date() } },
    { new: true },
  ).exec();
  if (!notification) throw new ApiError('Notification not found', 404, 'NOT_FOUND');
  return toDTO(notification);
}

export async function listAdminUsers(user: IUser) {
  if (user.role !== 'admin') throw new ApiError('Admin access required', 403, 'FORBIDDEN');
  if (isLocalUser(user)) return [];
  await connectDB();
  const users = await User.find({}).sort({ createdAt: -1 }).limit(200).exec();
  return users.map((item) => ({
    id: item._id.toString(),
    name: item.name,
    email: item.email,
    role: item.role,
    createdAt: item.createdAt.toISOString(),
  }));
}

export async function updateAdminUserRole(user: IUser, id: string, role: UserRole) {
  if (user.role !== 'admin') throw new ApiError('Admin access required', 403, 'FORBIDDEN');
  requireConfiguredPersistence(user);
  await connectDB();
  const updated = await User.findByIdAndUpdate(id, { $set: { role } }, { new: true, runValidators: true }).exec();
  if (!updated) throw new ApiError('User not found', 404, 'NOT_FOUND');
  return {
    id: updated._id.toString(),
    name: updated.name,
    email: updated.email,
    role: updated.role,
  };
}

export async function listChatThreads(user: IUser) {
  if (isLocalUser(user)) return [];
  await connectDB();
  const threads = await ChatThread.find({ participantIds: userId(user) }).sort({ updatedAt: -1 }).exec();
  return threads.map(toDTO);
}

export async function createOrFindChatThread(user: IUser, participantId: string) {
  requireConfiguredPersistence(user);
  await connectDB();
  const participant = await User.findById(participantId).exec();
  if (!participant) throw new ApiError('Participant not found', 404, 'NOT_FOUND');

  const ids = [userId(user), participantId].sort();
  const thread = await ChatThread.findOneAndUpdate(
    { participantIds: { $all: ids, $size: ids.length } },
    { $setOnInsert: { participantIds: ids } },
    { upsert: true, new: true },
  ).exec();

  if (!thread) throw new ApiError('Unable to create chat thread', 500);
  return toDTO(thread);
}

export async function listChatMessages(user: IUser, threadId: string) {
  if (isLocalUser(user)) return [];
  await connectDB();
  const thread = await ChatThread.findOne({ _id: threadId, participantIds: userId(user) }).exec();
  if (!thread) throw new ApiError('Chat thread not found', 404, 'NOT_FOUND');
  const messages = await ChatMessage.find({ threadId }).sort({ createdAt: 1 }).exec();
  return messages.map(toDTO);
}

export async function createChatMessage(user: IUser, threadId: string, message: string) {
  requireConfiguredPersistence(user);
  await connectDB();
  const thread = await ChatThread.findOne({ _id: threadId, participantIds: userId(user) }).exec();
  if (!thread) throw new ApiError('Chat thread not found', 404, 'NOT_FOUND');
  const created = await ChatMessage.create({ threadId, senderId: userId(user), message });
  await ChatThread.updateOne({ _id: threadId }, { $set: { updatedAt: new Date() } }).exec();
  return toDTO(created);
}

async function createRazorpayProviderOrder(input: PaymentOrderInput) {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) {
    throw new ApiError('Razorpay is not configured', 503, 'SERVICE_UNAVAILABLE');
  }

  const response = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString('base64')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      amount: input.amount,
      currency: input.currency,
      receipt: `${input.purpose}-${Date.now()}`,
      notes: { purpose: input.purpose, consultationId: input.consultationId ?? '' },
    }),
  });

  if (!response.ok) throw new ApiError('Razorpay order creation failed', 502, 'SERVICE_UNAVAILABLE');
  return response.json() as Promise<{ id: string }>;
}

export async function createPaymentOrder(user: IUser, input: PaymentOrderInput) {
  requireConfiguredPersistence(user);
  await connectDB();
  const providerOrder = await createRazorpayProviderOrder(input);
  const order = await PaymentOrder.create({
    userId: userId(user),
    amount: input.amount,
    currency: input.currency,
    purpose: input.purpose,
    consultationId: input.consultationId,
    providerOrderId: providerOrder.id,
    status: 'created',
  });
  return toDTO(order);
}

async function createVideoProviderSession(consultationId: string) {
  const providerUrl = process.env.VIDEO_PROVIDER_URL;
  const apiKey = process.env.VIDEO_PROVIDER_API_KEY;
  if (!providerUrl || !apiKey) {
    throw new ApiError('Video provider is not configured', 503, 'SERVICE_UNAVAILABLE');
  }

  const response = await fetch(new URL('/sessions', providerUrl), {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ consultationId }),
  });

  if (!response.ok) throw new ApiError('Video session creation failed', 502, 'SERVICE_UNAVAILABLE');
  return response.json() as Promise<{ provider: string; joinUrl: string; hostUrl?: string; expiresAt?: string }>;
}

export async function createVideoSession(user: IUser, consultationId: string) {
  requireConfiguredPersistence(user);
  await connectDB();
  const consultation = await Consultation.findById(consultationId).exec();
  if (!consultation) throw new ApiError('Consultation not found', 404, 'NOT_FOUND');
  const uid = userId(user);
  if (consultation.patientId !== uid && consultation.doctorId !== uid && user.role !== 'admin') {
    throw new ApiError('You cannot create a video session for this consultation', 403, 'FORBIDDEN');
  }

  const provider = await createVideoProviderSession(consultationId);
  const session = await VideoSession.create({
    consultationId,
    patientId: consultation.patientId,
    doctorId: consultation.doctorId,
    provider: provider.provider,
    joinUrl: provider.joinUrl,
    hostUrl: provider.hostUrl,
    startsAt: consultation.scheduledAt,
    expiresAt: provider.expiresAt ? new Date(provider.expiresAt) : undefined,
  });
  return toDTO(session);
}

export async function generateHealthSummaryPdf(user: IUser) {
  if (isLocalUser(user)) {
    const pdf = createSimplePdf([
      'Nirogitanman Health Summary',
      `Patient: ${user.name}`,
      `Email: ${user.email}`,
      'MongoDB is not configured for local development.',
    ]);
    return new Blob([pdf], { type: 'application/pdf' });
  }

  await connectDB();
  const uid = userId(user);
  const [medicines, consultations, vitals, records] = await Promise.all([
    import('@/models/Medicine').then(({ Medicine }) => Medicine.find({ patientId: uid }).sort({ startDate: -1 }).limit(20).exec()),
    Consultation.find({ patientId: uid }).sort({ scheduledAt: -1 }).limit(20).exec(),
    Vital.find({ userId: uid }).sort({ measuredAt: -1 }).limit(20).exec(),
    HealthRecord.find({ userId: uid }).sort({ recordedAt: -1 }).limit(20).exec(),
  ]);

  const lines = [
    `Nirogitanman Health Summary`,
    `Patient: ${user.name}`,
    `Email: ${user.email}`,
    `Generated: ${new Date().toISOString()}`,
    `Medicines: ${medicines.length}`,
    `Consultations: ${consultations.length}`,
    `Vitals: ${vitals.length}`,
    `Records: ${records.length}`,
  ];

  const pdf = createSimplePdf(lines);
  return new Blob([pdf], { type: 'application/pdf' });
}

function createSimplePdf(lines: string[]) {
  const escaped = lines.map((line) => line.replace(/[()\\]/g, '\\$&'));
  const content = [
    'BT',
    '/F1 14 Tf',
    '50 760 Td',
    ...escaped.flatMap((line, index) => [`(${line}) Tj`, index === escaped.length - 1 ? '' : '0 -24 Td']),
    'ET',
  ].filter(Boolean).join('\n');

  const objects = [
    '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
    '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj',
    '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >> endobj',
    '4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj',
    `5 0 obj << /Length ${Buffer.byteLength(content)} >> stream\n${content}\nendstream endobj`,
  ];
  const body = objects.join('\n');
  return `%PDF-1.4\n${body}\ntrailer << /Root 1 0 R >>\n%%EOF`;
}

export function canManageDoctorModule(user: IUser) {
  return isDoctorRole(user.role) || user.role === 'admin';
}

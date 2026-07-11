import { z } from 'zod';
import { USER_ROLES } from '@/lib/roles';

export const emailSchema = z.string().trim().toLowerCase().email('A valid email is required');

export const credentialsSchema = z.object({
  email: emailSchema,
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export const registerSchema = credentialsSchema.extend({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(120),
});

export const userRoleSchema = z.enum(USER_ROLES);

export const aiChatSchema = z.object({
  message: z.string().trim().min(1, 'Message is required').max(2_000, 'Message is too long'),
});

export const dietSchema = z.object({
  goal: z.enum(['weight_loss', 'muscle_gain', 'maintenance']).optional().default('maintenance'),
  calories: z
    .union([z.string().trim().regex(/^[0-9]+$/, 'Calories must be a number'), z.number().int().positive()])
    .optional(),
  restrictions: z
    .union([z.string().trim(), z.array(z.string().trim())])
    .optional()
    .transform((value) => {
      if (!value) return [];
      if (typeof value === 'string') return value.split(',').map((item) => item.trim()).filter(Boolean);
      return value.filter(Boolean);
    }),
});

export const medicineSchema = z.object({
  name: z.string().trim().min(1, 'Medicine name is required').max(120),
  genericName: z.string().trim().max(120).optional(),
  category: z.string().trim().min(1, 'Category is required').max(80),
  dosage: z.string().trim().min(1, 'Dosage is required').max(80),
  frequency: z.string().trim().min(1, 'Frequency is required').max(80),
  prescribedBy: z.string().trim().min(1, 'Prescriber is required').max(120),
  startDate: z.coerce.date(),
  endDate: z.coerce.date().optional(),
  isActive: z.boolean().optional(),
  notes: z.string().trim().max(1_000).optional(),
});

export const consultationSchema = z.object({
  doctorId: z.string().trim().min(1, 'Doctor is required'),
  specialty: z.string().trim().min(1, 'Specialty is required').max(120),
  scheduledAt: z.coerce.date(),
  type: z.enum(['virtual', 'in-person']).default('virtual'),
  notes: z.string().trim().max(1_000).optional(),
  location: z.string().trim().max(200).optional(),
});

export const consultationStatusSchema = z.object({
  status: z.enum(['scheduled', 'completed', 'cancelled']),
});

export const idParamSchema = z.object({
  id: z.string().trim().min(1, 'ID is required'),
});

export const doctorSearchSchema = z.object({
  q: z.string().trim().max(120).optional().default(''),
  specialty: z.string().trim().max(120).optional(),
});

export const healthRecordSchema = z.object({
  title: z.string().trim().min(1).max(160),
  category: z.enum(['lab_report', 'prescription', 'imaging', 'discharge_summary', 'other']).default('other'),
  documentUrl: z.string().trim().url().optional(),
  notes: z.string().trim().max(2_000).optional(),
  recordedAt: z.coerce.date().optional(),
  familyProfileId: z.string().trim().optional(),
});

export const vitalSchema = z.object({
  type: z.enum(['blood_pressure', 'heart_rate', 'blood_glucose', 'temperature', 'oxygen_saturation', 'weight', 'height']),
  value: z.number().finite(),
  secondaryValue: z.number().finite().optional(),
  unit: z.string().trim().min(1).max(30),
  measuredAt: z.coerce.date().optional(),
  notes: z.string().trim().max(1_000).optional(),
  familyProfileId: z.string().trim().optional(),
});

export const reviewSchema = z.object({
  doctorId: z.string().trim().min(1),
  rating: z.number().int().min(1).max(5),
  comment: z.string().trim().max(1_000).optional(),
});

export const familyProfileSchema = z.object({
  name: z.string().trim().min(2).max(120),
  relationship: z.string().trim().min(2).max(80),
  dateOfBirth: z.coerce.date().optional(),
  bloodGroup: z.string().trim().max(10).optional(),
  notes: z.string().trim().max(1_000).optional(),
});

export const notificationSchema = z.object({
  userId: z.string().trim().min(1).optional(),
  title: z.string().trim().min(1).max(160),
  message: z.string().trim().min(1).max(1_000),
  type: z.enum(['system', 'consultation', 'medicine', 'payment', 'chat']).default('system'),
});

export const chatThreadSchema = z.object({
  participantId: z.string().trim().min(1),
});

export const chatMessageSchema = z.object({
  message: z.string().trim().min(1).max(2_000),
});

export const paymentOrderSchema = z.object({
  amount: z.number().int().positive(),
  currency: z.string().trim().length(3).default('INR'),
  purpose: z.enum(['subscription', 'consultation']),
  consultationId: z.string().trim().optional(),
});

export const videoSessionSchema = z.object({
  consultationId: z.string().trim().min(1),
});

export type AIChatInput = z.infer<typeof aiChatSchema>;
export type DietInput = z.infer<typeof dietSchema>;
export type MedicineInput = z.infer<typeof medicineSchema>;
export type ConsultationInput = z.infer<typeof consultationSchema>;
export type HealthRecordInput = z.infer<typeof healthRecordSchema>;
export type VitalInput = z.infer<typeof vitalSchema>;
export type ReviewInput = z.infer<typeof reviewSchema>;
export type FamilyProfileInput = z.infer<typeof familyProfileSchema>;
export type NotificationInput = z.infer<typeof notificationSchema>;
export type PaymentOrderInput = z.infer<typeof paymentOrderSchema>;

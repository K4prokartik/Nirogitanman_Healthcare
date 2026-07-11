import { Consultation, type IConsultation } from '@/models/Consultation';
import { Medicine, type IMedicine } from '@/models/Medicine';
import { User } from '@/models/User';
import type { IUser } from '@/models/User';
import { connectDB } from '@/lib/db';
import { ApiError } from '@/lib/api';
import { isLocalAuthFallbackEnabled, isLocalUserId } from '@/lib/localAuth';
import type { ConsultationInput, MedicineInput } from '@/lib/validators';

export type ConsultationDTO = {
  id: string;
  patientId: string;
  patientName?: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  scheduledAt: string;
  type: 'virtual' | 'in-person';
  status: 'scheduled' | 'completed' | 'cancelled';
  notes?: string;
  location?: string;
  createdAt: string;
};

export type MedicineDTO = {
  id: string;
  name: string;
  genericName?: string;
  category: string;
  dosage: string;
  frequency: string;
  prescribedBy: string;
  patientId: string;
  startDate: string;
  endDate?: string;
  isActive: boolean;
  notes?: string;
  createdAt: string;
};

export type DoctorDTO = {
  id: string;
  name: string;
  email: string;
};

function mapConsultation(consultation: IConsultation, patientName?: string): ConsultationDTO {
  return {
    id: consultation._id.toString(),
    patientId: consultation.patientId,
    patientName,
    doctorId: consultation.doctorId,
    doctorName: consultation.doctorName,
    specialty: consultation.specialty,
    scheduledAt: consultation.scheduledAt.toISOString(),
    type: consultation.type,
    status: consultation.status,
    notes: consultation.notes,
    location: consultation.location,
    createdAt: consultation.createdAt.toISOString(),
  };
}

function mapMedicine(medicine: IMedicine): MedicineDTO {
  return {
    id: medicine._id.toString(),
    name: medicine.name,
    genericName: medicine.genericName,
    category: medicine.category,
    dosage: medicine.dosage,
    frequency: medicine.frequency,
    prescribedBy: medicine.prescribedBy,
    patientId: medicine.patientId,
    startDate: medicine.startDate.toISOString(),
    endDate: medicine.endDate?.toISOString(),
    isActive: medicine.isActive,
    notes: medicine.notes,
    createdAt: medicine.createdAt.toISOString(),
  };
}

export async function fetchDoctors(): Promise<DoctorDTO[]> {
  if (isLocalAuthFallbackEnabled()) {
    return [];
  }

  await connectDB();
  const doctors = await User.find({ role: 'doctor' }).sort({ name: 1 }).lean().exec();
  return doctors.map((doctor) => ({
    id: doctor._id.toString(),
    name: doctor.name,
    email: doctor.email,
  }));
}

export async function fetchConsultationsForUser(user: IUser): Promise<ConsultationDTO[]> {
  if (isLocalUserId(user._id.toString())) {
    return [];
  }

  await connectDB();
  const userId = user._id.toString();
  const query = user.role === 'doctor' ? { doctorId: userId } : { patientId: userId };
  const consultations = await Consultation.find(query).sort({ scheduledAt: -1 }).exec();

  if (user.role !== 'doctor') {
    return consultations.map((consultation) => mapConsultation(consultation, user.name));
  }

  const patientIds = [...new Set(consultations.map((consultation) => consultation.patientId))];
  const patients = await User.find({ _id: { $in: patientIds } }).select('name').lean().exec();
  const patientNames = new Map(patients.map((patient) => [patient._id.toString(), patient.name]));

  return consultations.map((consultation) => mapConsultation(consultation, patientNames.get(consultation.patientId)));
}

export async function fetchMedicinesForUser(user: IUser): Promise<MedicineDTO[]> {
  if (isLocalUserId(user._id.toString())) {
    return [];
  }

  await connectDB();
  const userId = user._id.toString();
  const medicines = await Medicine.find({ patientId: userId }).sort({ startDate: -1 }).exec();
  return medicines.map(mapMedicine);
}

export async function createMedicineForUser(user: IUser, input: MedicineInput): Promise<MedicineDTO> {
  if (isLocalUserId(user._id.toString())) {
    throw new ApiError('Configure MongoDB to save medicines', 503, 'SERVICE_UNAVAILABLE');
  }

  await connectDB();
  const medicine = await Medicine.create({
    ...input,
    patientId: user._id.toString(),
    isActive: input.isActive ?? true,
  });
  return mapMedicine(medicine);
}

export async function updateMedicineForUser(user: IUser, id: string, input: Partial<MedicineInput>): Promise<MedicineDTO> {
  await connectDB();
  const medicine = await Medicine.findOneAndUpdate(
    { _id: id, patientId: user._id.toString() },
    { $set: input },
    { new: true, runValidators: true },
  ).exec();
  if (!medicine) throw new ApiError('Medicine not found', 404, 'NOT_FOUND');
  return mapMedicine(medicine);
}

export async function deleteMedicineForUser(user: IUser, id: string): Promise<void> {
  await connectDB();
  const result = await Medicine.deleteOne({ _id: id, patientId: user._id.toString() }).exec();
  if (!result.deletedCount) throw new ApiError('Medicine not found', 404, 'NOT_FOUND');
}

export async function createConsultationForUser(user: IUser, input: ConsultationInput): Promise<ConsultationDTO> {
  if (isLocalUserId(user._id.toString())) {
    throw new ApiError('Configure MongoDB to book consultations', 503, 'SERVICE_UNAVAILABLE');
  }

  await connectDB();
  const doctor = await User.findOne({ _id: input.doctorId, role: 'doctor' }).exec();
  if (!doctor) {
    throw new ApiError('Selected doctor was not found', 404, 'NOT_FOUND');
  }

  const consultation = await Consultation.create({
    patientId: user._id.toString(),
    doctorId: doctor._id.toString(),
    doctorName: doctor.name,
    specialty: input.specialty,
    scheduledAt: input.scheduledAt,
    type: input.type,
    status: 'scheduled',
    notes: input.notes,
    location: input.location,
  });

  return mapConsultation(consultation, user.name);
}

export async function updateConsultationStatusForUser(user: IUser, id: string, status: IConsultation['status']): Promise<ConsultationDTO> {
  await connectDB();
  const query = user.role === 'doctor'
    ? { _id: id, doctorId: user._id.toString() }
    : { _id: id, patientId: user._id.toString() };
  const consultation = await Consultation.findOneAndUpdate(query, { $set: { status } }, { new: true, runValidators: true }).exec();
  if (!consultation) throw new ApiError('Consultation not found', 404, 'NOT_FOUND');
  return mapConsultation(consultation, user.role === 'doctor' ? undefined : user.name);
}

export async function fetchDoctorDashboard(user: IUser) {
  if (isLocalUserId(user._id.toString())) {
    return {
      todayCount: 0,
      totalPatients: 0,
      consultations: [],
    };
  }

  await connectDB();
  const now = new Date();
  const startOfDay = new Date(now);
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date(now);
  endOfDay.setHours(23, 59, 59, 999);

  const [consultations, todayCount, patientIds] = await Promise.all([
    fetchConsultationsForUser(user),
    Consultation.countDocuments({
      doctorId: user._id.toString(),
      scheduledAt: { $gte: startOfDay, $lte: endOfDay },
      status: { $ne: 'cancelled' },
    }),
    Consultation.distinct('patientId', { doctorId: user._id.toString() }),
  ]);

  return {
    todayCount,
    totalPatients: patientIds.length,
    consultations,
  };
}

export async function fetchPatientDashboard(user: IUser) {
  if (isLocalUserId(user._id.toString())) {
    return {
      upcomingAppointments: 0,
      activePrescriptions: 0,
    };
  }

  await connectDB();
  const now = new Date();
  const userId = user._id.toString();
  const [upcomingAppointments, activePrescriptions] = await Promise.all([
    Consultation.countDocuments({
      patientId: userId,
      scheduledAt: { $gte: now },
      status: 'scheduled',
    }),
    Medicine.countDocuments({
      patientId: userId,
      isActive: true,
    }),
  ]);

  return {
    upcomingAppointments,
    activePrescriptions,
  };
}

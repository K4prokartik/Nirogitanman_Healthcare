import mongoose, { Schema, type Document } from "mongoose";

export interface IMedicine extends Document {
  name:          string;
  genericName?:  string;
  category:      string;
  dosage:        string;
  frequency:     string;
  prescribedBy:  string;
  patientId:     string;
  startDate:     Date;
  endDate?:      Date;
  isActive:      boolean;
  notes?:        string;
  createdAt:     Date;
  updatedAt:     Date;
}

const MedicineSchema = new Schema<IMedicine>({
  name:         { type: String, required: true, trim: true },
  genericName:  { type: String, trim: true },
  category:     { type: String, required: true, trim: true },
  dosage:       { type: String, required: true, trim: true },
  frequency:    { type: String, required: true, trim: true },
  prescribedBy: { type: String, required: true, trim: true },
  patientId:    { type: String, required: true, index: true },
  startDate:    { type: Date, required: true },
  endDate:      { type: Date },
  isActive:     { type: Boolean, default: true, index: true },
  notes:        { type: String, trim: true },
}, { timestamps: true });

MedicineSchema.index({ patientId: 1, startDate: -1 });
MedicineSchema.index({ patientId: 1, isActive: 1 });

export const Medicine = mongoose.models.Medicine || mongoose.model<IMedicine>("Medicine", MedicineSchema);

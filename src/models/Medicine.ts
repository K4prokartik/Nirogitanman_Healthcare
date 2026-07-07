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
}

const MedicineSchema = new Schema<IMedicine>({
  name:         { type: String, required: true },
  genericName:  { type: String },
  category:     { type: String, required: true },
  dosage:       { type: String, required: true },
  frequency:    { type: String, required: true },
  prescribedBy: { type: String, required: true },
  patientId:    { type: String, required: true },
  startDate:    { type: Date, required: true },
  endDate:      { type: Date },
  isActive:     { type: Boolean, default: true },
  notes:        { type: String },
}, { timestamps: true });

export const Medicine = mongoose.models.Medicine || mongoose.model<IMedicine>("Medicine", MedicineSchema);

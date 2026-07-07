import mongoose, { Schema, type Document } from "mongoose";

export interface IConsultation extends Document {
  patientId:   string;
  doctorId:    string;
  doctorName:  string;
  specialty:   string;
  scheduledAt: Date;
  type:        "virtual" | "in-person";
  status:      "scheduled" | "completed" | "cancelled";
  notes?:      string;
  location?:   string;
  createdAt:   Date;
}

const ConsultationSchema = new Schema<IConsultation>({
  patientId:   { type: String, required: true },
  doctorId:    { type: String, required: true },
  doctorName:  { type: String, required: true },
  specialty:   { type: String, required: true },
  scheduledAt: { type: Date,   required: true },
  type:        { type: String, enum: ["virtual","in-person"], default: "virtual" },
  status:      { type: String, enum: ["scheduled","completed","cancelled"], default: "scheduled" },
  notes:       { type: String },
  location:    { type: String },
}, { timestamps: true });

export const Consultation = mongoose.models.Consultation || mongoose.model<IConsultation>("Consultation", ConsultationSchema);

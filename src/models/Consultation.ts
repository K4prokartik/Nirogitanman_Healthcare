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
  updatedAt:   Date;
}

const ConsultationSchema = new Schema<IConsultation>({
  patientId:   { type: String, required: true, index: true },
  doctorId:    { type: String, required: true, index: true },
  doctorName:  { type: String, required: true, trim: true },
  specialty:   { type: String, required: true, trim: true },
  scheduledAt: { type: Date,   required: true },
  type:        { type: String, enum: ["virtual","in-person"], default: "virtual", index: true },
  status:      { type: String, enum: ["scheduled","completed","cancelled"], default: "scheduled", index: true },
  notes:       { type: String, trim: true },
  location:    { type: String, trim: true },
}, { timestamps: true });

ConsultationSchema.index({ patientId: 1, scheduledAt: -1 });
ConsultationSchema.index({ doctorId: 1, scheduledAt: -1 });
ConsultationSchema.index({ status: 1, scheduledAt: 1 });

export const Consultation = mongoose.models.Consultation || mongoose.model<IConsultation>("Consultation", ConsultationSchema);

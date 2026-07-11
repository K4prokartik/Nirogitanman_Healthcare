import mongoose, { Schema, type Document } from "mongoose";

export interface IAIInteraction extends Document {
  userId: string;
  type: "chat" | "diet";
  status: "completed" | "failed";
  input: Record<string, unknown>;
  output?: Record<string, unknown>;
  errorMessage?: string;
  createdAt: Date;
  updatedAt: Date;
}

const AIInteractionSchema = new Schema<IAIInteraction>({
  userId:       { type: String, required: true, index: true },
  type:         { type: String, enum: ["chat", "diet"], required: true, index: true },
  status:       { type: String, enum: ["completed", "failed"], required: true, index: true },
  input:        { type: Schema.Types.Mixed, required: true },
  output:       { type: Schema.Types.Mixed },
  errorMessage: { type: String, trim: true },
}, { timestamps: true });

AIInteractionSchema.index({ userId: 1, createdAt: -1 });

export const AIInteraction = mongoose.models.AIInteraction || mongoose.model<IAIInteraction>("AIInteraction", AIInteractionSchema);

import mongoose, { Schema, type Document } from "mongoose";
import type { UserRole } from "@/lib/roles";

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  image?: string;
  role: UserRole;
  subscription: { plan: "free" | "paid"; expiresAt?: Date };
  emailVerified?: Date;
  createdAt: Date;
}

const UserSchema = new Schema<IUser>({
  name:           { type: String, required: true },
  email:          { type: String, required: true, unique: true, lowercase: true },
  password:       { type: String },
  image:          { type: String },
  role:           { type: String, enum: ["doctor","paid_user","free_user"], default: "free_user" },
  subscription:   { plan: { type: String, enum: ["free","paid"], default: "free" }, expiresAt: Date },
  emailVerified:  { type: Date },
}, { timestamps: true });

export const User = mongoose.models.User || mongoose.model<IUser>("User", UserSchema);

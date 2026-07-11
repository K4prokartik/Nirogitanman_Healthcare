import mongoose, { Schema, type Document } from "mongoose";
import { USER_ROLES, type UserRole } from "@/lib/roles";

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  image?: string;
  role: UserRole;
  subscription: { plan: "free" | "paid"; expiresAt?: Date };
  emailVerified?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>({
  name:           { type: String, required: true, trim: true },
  email:          { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  password:       { type: String, select: false },
  image:          { type: String, trim: true },
  role:           { type: String, enum: USER_ROLES, default: "free_user", index: true },
  subscription:   { plan: { type: String, enum: ["free","paid"], default: "free" }, expiresAt: Date },
  emailVerified:  { type: Date },
}, { timestamps: true });

UserSchema.index({ email: 1 }, { unique: true });

export const User = mongoose.models.User || mongoose.model<IUser>("User", UserSchema);

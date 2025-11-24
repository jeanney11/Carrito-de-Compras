import { Schema, model } from 'mongoose';

const userSchema = new Schema(
  {
    nombreCompleto: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    username: { type: String, required: true, unique: true, trim: true },
    passwordHash: { type: String, required: true },
    rol: { type: String, enum: ['admin', 'cliente'], default: 'cliente' }
  },
  { timestamps: true }
);

const User = model('User', userSchema);
export default User;
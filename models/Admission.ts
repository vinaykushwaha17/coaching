import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAdmission extends Document {
  name: string;
  phone: string;
  classLevel: string;
  course: string;
  status: 'pending' | 'contacted' | 'enrolled';
  createdAt: Date;
}

const AdmissionSchema = new Schema<IAdmission>(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    classLevel: { type: String, required: true },
    course: { type: String, required: true },
    status: {
      type: String,
      enum: ['pending', 'contacted', 'enrolled'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

const Admission: Model<IAdmission> =
  mongoose.models.Admission ??
  mongoose.model<IAdmission>('Admission', AdmissionSchema);

export default Admission;

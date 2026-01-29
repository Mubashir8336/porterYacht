import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IYacht extends Document {
  id: string;
  name: string;
  location: string;
  price: string;
  image: string;
  createdAt: Date;
  updatedAt: Date;
}

const YachtSchema: Schema = new Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: String,
      required: true,
      trim: true,
    },
    image: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Check if model already exists to avoid recompilation errors
const Yacht: Model<IYacht> = mongoose.models.Yacht || mongoose.model<IYacht>('Yacht', YachtSchema);

export default Yacht;

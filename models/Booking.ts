import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IBooking extends Document {
  charterType: 'day' | 'multi';
  location: string;
  duration: string;
  date: string;
  numberOfPassengers: number;
  budget: string;
  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema: Schema = new Schema(
  {
    charterType: {
      type: String,
      required: true,
      enum: ['day', 'multi'],
    },
    location: {
      type: String,
      required: true,
    },
    duration: {
      type: String,
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
    numberOfPassengers: {
      type: Number,
      required: true,
      min: 1,
    },
    budget: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Check if model already exists to avoid recompilation errors
const Booking: Model<IBooking> = mongoose.models.Booking || mongoose.model<IBooking>('Booking', BookingSchema);

export default Booking;

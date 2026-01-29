import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Booking from '@/models/Booking';

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const { charterType, location, duration, date, numberOfPassengers, budget } = body;

    // Validate required fields
    if (!charterType || !location || !duration || !date || !numberOfPassengers || !budget) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Validate charterType
    if (!['day', 'multi'].includes(charterType)) {
      return NextResponse.json(
        { error: 'Invalid charter type' },
        { status: 400 }
      );
    }

    // Validate numberOfPassengers
    if (typeof numberOfPassengers !== 'number' || numberOfPassengers < 1) {
      return NextResponse.json(
        { error: 'Number of passengers must be at least 1' },
        { status: 400 }
      );
    }

    // Create new booking
    const booking = new Booking({
      charterType,
      location,
      duration,
      date,
      numberOfPassengers,
      budget,
    });

    await booking.save();

    return NextResponse.json(
      {
        success: true,
        message: 'Booking submitted successfully',
        booking: {
          id: booking._id,
          charterType: booking.charterType,
          location: booking.location,
          duration: booking.duration,
          date: booking.date,
          numberOfPassengers: booking.numberOfPassengers,
          budget: booking.budget,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error saving booking:', error);
    return NextResponse.json(
      {
        error: 'Failed to save booking',
        message: error.message || 'An unexpected error occurred',
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await connectDB();
    const bookings = await Booking.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, bookings }, { status: 200 });
  } catch (error: any) {
    console.error('Error fetching bookings:', error);
    return NextResponse.json(
      { error: 'Failed to fetch bookings', message: error.message },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Booking from '@/models/Booking';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Helper function to verify admin token
function verifyAdminToken(request: NextRequest): { valid: boolean; admin?: any; error?: string } {
  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '');

    if (!token) {
      return { valid: false, error: 'No token provided' };
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any;

    if (decoded.role !== 'admin') {
      return { valid: false, error: 'Unauthorized' };
    }

    return { valid: true, admin: decoded };
  } catch (error: any) {
    return { valid: false, error: 'Invalid or expired token' };
  }
}

// PUT - Update booking (admin only)
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const auth = verifyAdminToken(request);
    if (!auth.valid) {
      return NextResponse.json(
        { error: auth.error || 'Unauthorized' },
        { status: 401 }
      );
    }

    await connectDB();

    const body = await request.json();
    const { charterType, location, duration, date, numberOfPassengers, budget } = body;

    // Find booking by ID
    const booking = await Booking.findById(params.id);

    if (!booking) {
      return NextResponse.json(
        { error: 'Booking not found' },
        { status: 404 }
      );
    }

    // Validate charterType if provided
    if (charterType && !['day', 'multi'].includes(charterType)) {
      return NextResponse.json(
        { error: 'Invalid charter type' },
        { status: 400 }
      );
    }

    // Validate numberOfPassengers if provided
    if (numberOfPassengers !== undefined && (typeof numberOfPassengers !== 'number' || numberOfPassengers < 1)) {
      return NextResponse.json(
        { error: 'Number of passengers must be at least 1' },
        { status: 400 }
      );
    }

    // Update fields
    if (charterType) booking.charterType = charterType;
    if (location) booking.location = location;
    if (duration) booking.duration = duration;
    if (date) booking.date = date;
    if (numberOfPassengers !== undefined) booking.numberOfPassengers = numberOfPassengers;
    if (budget) booking.budget = budget;

    await booking.save();

    return NextResponse.json(
      {
        success: true,
        message: 'Booking updated successfully',
        booking,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error updating booking:', error);
    return NextResponse.json(
      {
        error: 'Failed to update booking',
        message: error.message || 'An unexpected error occurred',
      },
      { status: 500 }
    );
  }
}

// DELETE - Delete booking (admin only)
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const auth = verifyAdminToken(request);
    if (!auth.valid) {
      return NextResponse.json(
        { error: auth.error || 'Unauthorized' },
        { status: 401 }
      );
    }

    await connectDB();

    const booking = await Booking.findByIdAndDelete(params.id);

    if (!booking) {
      return NextResponse.json(
        { error: 'Booking not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Booking deleted successfully',
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error deleting booking:', error);
    return NextResponse.json(
      {
        error: 'Failed to delete booking',
        message: error.message || 'An unexpected error occurred',
      },
      { status: 500 }
    );
  }
}

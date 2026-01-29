import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Yacht from '@/models/Yacht';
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

// PUT - Update yacht (admin only)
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
    const { name, location, price, image } = body;

    // Find yacht by MongoDB _id
    const yacht = await Yacht.findById(params.id);

    if (!yacht) {
      return NextResponse.json(
        { error: 'Yacht not found' },
        { status: 404 }
      );
    }

    // Update fields
    if (name) yacht.name = name;
    if (location) yacht.location = location;
    if (price) yacht.price = price;
    if (image) yacht.image = image;

    await yacht.save();

    return NextResponse.json(
      {
        success: true,
        message: 'Yacht updated successfully',
        yacht,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error updating yacht:', error);
    return NextResponse.json(
      {
        error: 'Failed to update yacht',
        message: error.message || 'An unexpected error occurred',
      },
      { status: 500 }
    );
  }
}

// DELETE - Delete yacht (admin only)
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

    const yacht = await Yacht.findByIdAndDelete(params.id);

    if (!yacht) {
      return NextResponse.json(
        { error: 'Yacht not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Yacht deleted successfully',
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error deleting yacht:', error);
    return NextResponse.json(
      {
        error: 'Failed to delete yacht',
        message: error.message || 'An unexpected error occurred',
      },
      { status: 500 }
    );
  }
}

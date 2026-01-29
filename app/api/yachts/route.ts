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

// GET - Fetch all yachts (public endpoint for landing page)
export async function GET() {
  try {
    await connectDB();
    const yachts = await Yacht.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, yachts }, { status: 200 });
  } catch (error: any) {
    console.error('Error fetching yachts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch yachts', message: error.message },
      { status: 500 }
    );
  }
}

// POST - Create new yacht (admin only)
export async function POST(request: NextRequest) {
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
    const { id, name, location, price, image } = body;

    // Validate required fields
    if (!id || !name || !location || !price || !image) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Check if yacht with same ID already exists
    const existingYacht = await Yacht.findOne({ id });
    if (existingYacht) {
      return NextResponse.json(
        { error: 'Yacht with this ID already exists' },
        { status: 400 }
      );
    }

    // Create new yacht
    const yacht = new Yacht({
      id,
      name,
      location,
      price,
      image,
    });

    await yacht.save();

    return NextResponse.json(
      {
        success: true,
        message: 'Yacht created successfully',
        yacht,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating yacht:', error);
    return NextResponse.json(
      {
        error: 'Failed to create yacht',
        message: error.message || 'An unexpected error occurred',
      },
      { status: 500 }
    );
  }
}

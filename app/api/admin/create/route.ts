import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Admin from '@/models/Admin';

/**
 * This endpoint should be used ONCE to create the initial admin user.
 * After creating the admin, you should disable or protect this endpoint in production.
 * 
 * Usage: POST /api/admin/create
 * Body: { username: "admin", password: "yourpassword" }
 */
export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const { username, password } = body;

    // Validate required fields
    if (!username || !password) {
      return NextResponse.json(
        { error: 'Username and password are required' },
        { status: 400 }
      );
    }

    // Validate password length
    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters' },
        { status: 400 }
      );
    }

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ username: username.toLowerCase() });
    if (existingAdmin) {
      return NextResponse.json(
        { error: 'Admin with this username already exists' },
        { status: 400 }
      );
    }

    // Create new admin (password will be hashed by the pre-save hook)
    const admin = new Admin({
      username: username.toLowerCase(),
      password,
      role: 'admin',
    });

    await admin.save();

    return NextResponse.json(
      {
        success: true,
        message: 'Admin user created successfully',
        admin: {
          id: admin._id,
          username: admin.username,
          role: admin.role,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating admin:', error);
    return NextResponse.json(
      {
        error: 'Failed to create admin',
        message: error.message || 'An unexpected error occurred',
      },
      { status: 500 }
    );
  }
}

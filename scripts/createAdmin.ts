/**
 * Script to create an initial admin user
 * Run this with: npx tsx scripts/createAdmin.ts [username] [password]
 * Or use: node -r ts-node/register scripts/createAdmin.ts [username] [password]
 */

import mongoose from 'mongoose';
import Admin from '../models/Admin';
import * as dotenv from 'dotenv';
import * as path from 'path';
import * as fs from 'fs';

// Load .env.local file
const envPath = path.join(process.cwd(), '.env.local');
if (fs.existsSync(envPath)) {
  dotenv.config({ path: envPath });
}

const MONGODB_URI = process.env.MONGODB_URI || '';

if (!MONGODB_URI) {
  console.error('Please set MONGODB_URI environment variable');
  process.exit(1);
}

async function createAdmin() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Get admin credentials from command line arguments or use defaults
    const username = process.argv[2] || 'admin';
    const password = process.argv[3] || 'admin123';

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ username });
    if (existingAdmin) {
      console.log(`Admin with username "${username}" already exists.`);
      process.exit(0);
    }

    // Create new admin
    const admin = new Admin({
      username,
      password, // Will be hashed by the pre-save hook
      role: 'admin',
    });

    await admin.save();
    console.log(`Admin user created successfully!`);
    console.log(`Username: ${username}`);
    console.log(`Password: ${password}`);
    console.log('\n⚠️  Please change the default password after first login!');

    process.exit(0);
  } catch (error: any) {
    console.error('Error creating admin:', error);
    process.exit(1);
  }
}

createAdmin();

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

### Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key_for_admin_authentication
```

### Setup Admin User

Before accessing the admin dashboard, you need to create an admin user. You can do this by:

1. **Using the API endpoint** (easiest):
   ```bash
   curl -X POST http://localhost:3000/api/admin/create \
     -H "Content-Type: application/json" \
     -d '{"username":"admin","password":"yourSecurePassword123"}'
   ```
   Or use any HTTP client like Postman, or create a simple HTML form to call this endpoint.

2. **Using the script**:
   ```bash
   npx tsx scripts/createAdmin.ts [username] [password]
   ```
   Example:
   ```bash
   npx tsx scripts/createAdmin.ts admin mySecurePassword123
   ```
   If no arguments are provided, it will create an admin with username `admin` and password `admin123`.

3. **Or manually create via MongoDB** - Create a document in the `admins` collection with:
   - `username`: your admin username
   - `password`: will be automatically hashed (minimum 6 characters)
   - `role`: "admin"

**Note:** After creating the admin, you may want to disable or protect the `/api/admin/create` endpoint in production for security.

### Running the Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Admin Dashboard

Access the admin dashboard at [http://localhost:3000/admin/dashboard](http://localhost:3000/admin/dashboard)

You will be redirected to the login page if not authenticated. Use the admin credentials you created to log in.

**Admin Dashboard Features:**
- **Booking History**: View, edit, and delete all bookings submitted through the booking form
- **Add Ships / Yachts**: Add, edit, and delete yachts that appear in the Featured Yachts section on the landing page

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load fonts.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

const mongoose = require('mongoose');
const User = require('../models/User');

const ensureDefaultAdmin = async () => {
  const adminEmail = String(process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const adminPassword = String(process.env.ADMIN_PASSWORD || '');

  if (!adminEmail || !adminPassword) {
    console.warn('ADMIN_EMAIL/ADMIN_PASSWORD not set. Skipping default admin bootstrap.');
    return;
  }

  const existingAdmin = await User.findOne({ email: adminEmail });
  if (existingAdmin) return;

  await User.create({
    name: 'System Administrator',
    email: adminEmail,
    password: adminPassword,
    role: 'admin',
    isActive: true
  });

  console.log(`Default admin created: ${adminEmail}`);
};

const connectDB = async () => {
  // Accept both MONGO_URI and MONGODB_URI so either .env format works
  const uri = String(process.env.MONGO_URI || process.env.MONGODB_URI || '').trim();
  const dbName = String(process.env.MONGO_DB_NAME || 'vehicle_system').trim();
  const serverSelectionTimeoutMS = Number(process.env.MONGO_SERVER_SELECTION_TIMEOUT_MS || 15000);

  if (!uri || uri.includes('<username>') || uri.includes('<password>')) {
    console.error('MongoDB URI is missing or still has placeholder values.');
    console.error('Open backend/.env and set MONGO_URI to your Atlas connection string.');
    process.exit(1);
  }

  try {
    const conn = await mongoose.connect(uri, {
      dbName,
      serverSelectionTimeoutMS,
      // Prefer IPv4 when local networks/ISPs have broken IPv6 routes.
      family: 4
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    await ensureDefaultAdmin();
  } catch (error) {
    console.error(`MongoDB Connection Failed: ${error.message}`);
    if (error.name === 'MongoServerSelectionError' || /Could not connect to any servers/i.test(error.message)) {
      console.error('Atlas troubleshooting:');
      console.error('1) Atlas -> Network Access: add your current public IP (or 0.0.0.0/0 for dev).');
      console.error('2) Atlas -> Database Access: verify username/password in MONGO_URI.');
      console.error('3) Use the mongodb+srv URI from Atlas and include a DB name (or set MONGO_DB_NAME).');
      console.error('4) If your network blocks MongoDB ports, try another network/VPN.');
    }
    process.exit(1);
  }
};

module.exports = connectDB;

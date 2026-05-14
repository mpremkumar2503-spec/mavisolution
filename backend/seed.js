import mongoose from 'mongoose';
import User from './models/User.js';
import Session from './models/Session.js';
import dotenv from 'dotenv';

dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected for seeding'))
  .catch((err) => console.log('MongoDB connection error:', err));

const seedUsers = async () => {
  try {
    // Clear existing users and sessions
    await User.deleteMany({});
    await Session.deleteMany({});

    // Create test users
    const users = [
      {
        name: 'Test User',
        email: 'test@example.com',
        address: '123 Test Street',
        password: 'password123',
      },
      {
        name: 'Admin User',
        email: 'admin@example.com',
        address: '456 Admin Ave',
        password: 'admin123',
      }
    ];

    for (const userData of users) {
      const user = new User(userData);
      await user.save();
      console.log(`Created user: ${user.email}`);
    }

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedUsers();
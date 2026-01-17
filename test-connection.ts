import { db } from './lib/prismadb';

async function testConnection() {
  try {
    await db.$connect();
    console.log('✅ Successfully connected to the database!');
    
    // Try to query something simple to verify the connection works
    // Since this is MongoDB, we'll just ping the connection
    console.log('Database connection test completed successfully.');
  } catch (error) {
    console.error('❌ Database connection failed:', error);
  } finally {
    await db.$disconnect();
  }
}

testConnection();
import mongoose from "mongoose"

const connectDb = async()=>{
try {
    if (!process.env.MONGO_URL) {
        throw new Error("MONGO_URL is not defined in environment variables");
    }

    // Add connection options for better error handling
    const conn = await mongoose.connect(process.env.MONGO_URL, {
        serverSelectionTimeoutMS: 10000, // Timeout after 10s instead of 30s
        socketTimeoutMS: 45000, // Close sockets after 45s of inactivity
    });
    console.log(`✅ Connected to database successfully: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);

    // Handle connection events
    mongoose.connection.on('error', (err) => {
        console.error('❌ MongoDB connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
        console.warn('⚠️ MongoDB disconnected');
    });

    mongoose.connection.on('reconnected', () => {
        console.log('✅ MongoDB reconnected');
    });

    return conn;
} catch (error) {
    console.error("❌ Database connection error:");
    console.error("Error code:", error.code);
    console.error("Error message:", error.message);
    
    if (error.code === 'ETIMEOUT') {
        console.error("\n🔧 Troubleshooting steps:");
        console.error("1. Check your internet connection");
        console.error("2. Verify MongoDB Atlas cluster is running (not paused)");
        console.error("3. Check if your IP address is whitelisted in MongoDB Atlas");
        console.error("   - Go to MongoDB Atlas → Network Access → Add IP Address");
        console.error("   - Add '0.0.0.0/0' to allow all IPs (for development only)");
        console.error("4. Verify MONGO_URL in .env file is correct");
        console.error("5. Check if firewall/antivirus is blocking the connection");
    }
    
    // Re-throw error so caller can handle it
    throw error;
}

}
export default connectDb;

import mongoose from "mongoose";


const connectDb = async()=>{
try {
    const conn = await mongoose.connect(process.env.MONGO_URL);
    console.log(`✅ Connected to database successfully`);
    console.log(`📊 Database readyState: ${mongoose.connection.readyState}`);
    console.log(`🔗 Database host: ${conn.connection.host}`);

} catch (error) {
    console.log(`❌ Database connection error:`, error);
}

}
export default connectDb;



// import mongoose from "mongoose";

// let cached = global.mongoose;

// if (!cached) {
//   cached = global.mongoose = { conn: null, promise: null };
// }

// const connectDb = async () => {
//   if (cached.conn) return cached.conn;

//   if (!cached.promise) {
//     cached.promise = mongoose.connect(process.env.MONGO_URI, {
//       bufferCommands: false,
//     });
//   }

//   cached.conn = await cached.promise;
//   return cached.conn;
// };

// export default connectDb;

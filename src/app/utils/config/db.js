import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGO_URI;

async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("DB Conncted Succesfully!");
    
  } catch (error) {
    console.log("DB Not Connected", error);
    
  }
  }

export default connectDB;
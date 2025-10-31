import mongoose from "mongoose";

const db = async () => {
  try {
    await mongoose.connect("mongodb+srv://srikrishna:krishna116@cluster0.7asvkfd.mongodb.net/students?retryWrites=true&w=majority"

);
    console.log("MongoDB is connected");
  } catch (error) {
    console.error("MongoDB connection error:", error);
  }
};

export default db;

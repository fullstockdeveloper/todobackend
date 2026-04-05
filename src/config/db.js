import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://marth:h1OVoRIRmxxnZ4lm@hcl.t2slkiy.mongodb.net/todoapp"
    );
    console.log("MongoDB Atlas Connected ✅");
  } catch (error) {
    console.error("DB Error:", error.message);
    process.exit(1);
  }
};

export default connectDB;
import mongoose from "mongoose";

export async function connectToDatabase(uri) {
    if (!uri) {
        throw new Error("MONGODB_URI is not defined in the environment variables.");
    }

    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 }); // fail fast if the database is unreachable

    console.log(`Connected to MongoDB: ${mongoose.connection.name}`);
}

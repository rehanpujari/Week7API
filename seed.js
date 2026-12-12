import mongoose from "mongoose";
import { connectToDatabase } from "./db.js";
import Task from "./models/Task.js";

const tasks = [
    { title: "Buy groceries", description: "Milk, eggs, bread", dueDate: "2026-12-20" },
    { title: "Finish REST API assignment", description: "Five endpoints + report", dueDate: "2026-12-31" },
    { title: "Book dentist appointment", isCompleted: true },
];

await connectToDatabase(process.env.MONGODB_URI);

await Task.deleteMany({});
await Task.insertMany(tasks);

console.log(`Created ${tasks.length} tasks in the database.`);

await mongoose.connection.disconnect();

import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Title is required"],
            trim: true,
            maxlength: [100, "Title cannot exceed 100 characters"],
        },
        description: {
            type: String,
        },
        isCompleted: {
            type: Boolean,
            default: false,
        },
        dueDate: {
            type: Date,
        },
    },
    { timestamps: true }, // adds createdAt and updatedAt automatically
);

const Task = mongoose.model("Task", taskSchema);

export default Task;

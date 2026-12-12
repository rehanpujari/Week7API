import express from "express";
import { connectToDatabase } from "./db.js";
import taskRouter from "./routes/tasks.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("To-Do API is running");
});

app.use("/api/tasks", taskRouter);

app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ error: "Invalid JSON in request body" });
    }

    if (err.name === "ValidationError" || err.name === "CastError") {
        const message = err.errors
            ? Object.values(err.errors).map((e) => e.message).join(", ")
            : err.message;
        return res.status(400).json({ error: message });
    }

    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
});

try {
    await connectToDatabase(process.env.MONGODB_URI);
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
} catch (err) {
    console.error("Could not start the server:", err.message);
    process.exit(1);
}

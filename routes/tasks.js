import { Router } from "express";
import mongoose from "mongoose";
import Task from "../models/Task.js";

const router = Router();
const FIELDS = ["title", "description", "isCompleted", "dueDate"];

function pickFields(body = {}) {
    const data = {};
    for (const field of FIELDS) {
        if (field in body) {
            data[field] = body[field];
        }
    }
    return data;
}

function isValidId(id) {
    return mongoose.isValidObjectId(id);
}

router.post("/", async (req, res) => {
    const task = await Task.create(pickFields(req.body)); // schema validation -> 400
    res.status(201).location(`/api/tasks/${task.id}`).json(task);
});

router.get("/", async (req, res) => {
    const filter = {};
    if (req.query.completed !== undefined) {
        if (req.query.completed !== "true" && req.query.completed !== "false") {
            return res.status(400).json({ error: 'completed must be "true" or "false"' });
        }
        filter.isCompleted = req.query.completed === "true";
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json(tasks);
});

router.get("/:id", async (req, res) => {
    const task = isValidId(req.params.id) ? await Task.findById(req.params.id) : null;
    if (!task) {
        return res.status(404).json({ error: "Task not found" });
    }
    res.json(task);
});

router.patch("/:id", async (req, res) => {
    const task = isValidId(req.params.id)
        ? await Task.findByIdAndUpdate(req.params.id, pickFields(req.body), {
              returnDocument: "after", // return the updated document
              runValidators: true, // validate the changes before saving
          })
        : null;
    if (!task) {
        return res.status(404).json({ error: "Task not found" });
    }
    res.json(task);
});

router.delete("/:id", async (req, res) => {
    const task = isValidId(req.params.id) ? await Task.findByIdAndDelete(req.params.id) : null;
    if (!task) {
        return res.status(404).json({ error: "Task not found" });
    }
    res.status(204).send();
});

export default router;

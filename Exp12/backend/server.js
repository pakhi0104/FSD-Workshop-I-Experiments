import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json());

const Student = mongoose.model("Student", new mongoose.Schema({
  rollNo: { type: String, required: true, unique: true, trim: true },
  name: { type: String, required: true, trim: true },
  age: { type: Number, required: true, min: 1, max: 100 },
  branch: { type: String, required: true, trim: true },
}, { timestamps: true }));

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.get("/api/students", async (req, res) => {
  res.json(await Student.find());
});

app.post("/api/students", async (req, res) => {
  res.status(201).json(await Student.create(req.body || {}));
});

app.put("/api/students/:id", async (req, res) => {
  const s = await Student.findByIdAndUpdate(req.params.id, req.body || {},
    { returnDocument: "after", runValidators: true });
  if (!s) return res.status(404).json({ message: "Student not found" });
  res.json(s);
});

app.delete("/api/students/:id", async (req, res) => {
  const s = await Student.findByIdAndDelete(req.params.id);
  if (!s) return res.status(404).json({ message: "Student not found" });
  res.json({ message: "Student deleted" });
});

app.use((err, req, res, next) => {
  const bad = ["ValidationError", "CastError"].includes(err.name) || err.code === 11000;
  res.status(bad ? 400 : 500).json({ message: err.message });
});

try {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("MongoDB connected");
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log(`API running on port ${port}`));
} catch (err) {
  console.error("Connection failed:", err.message);
  process.exit(1);
}
import "dotenv/config";
import express from "express";
import mongoose from "mongoose";

const app = express();
app.use(express.json());

const studentSchema = new mongoose.Schema(
  {
    rollNo: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    age: { type: Number, required: true, min: 1, max: 100 },
    branch: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const Student = mongoose.model("Student", studentSchema);
app.get("/", (req, res) => res.send("Student API is running"));

app.post("/students", async (req, res) => {
  const student = await Student.create(req.body || {});
  res.status(201).json(student);
});

app.get("/students", async (req, res) => {
  const students = await Student.find();
  res.status(200).json(students);
});

app.put("/students/:id", async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body || {}, {
    returnDocument: "after",
    runValidators: true,
  });
  if (!student) return res.status(404).json({ message: "Student not found" });
  res.json(student);
});

app.delete("/students/:id", async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return res.status(404).json({ message: "Student not found" });
  res.json({ message: "Student deleted" });
});

// Error handling
app.use((err, req, res, next) => {
  const badInput =
    err.name === "ValidationError" || err.name === "CastError" || err.code === 11000;
  res.status(badInput ? 400 : err.status || 500).json({ message: err.message });
});

// Start server only after the database connects
try {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("MongoDB connected");
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`API running on port ${port}`));
} catch (err) {
  console.error("Connection failed:", err.message);
}
import { useEffect, useState } from "react";
import { getStudents, addStudent, deleteStudent } from "./studentService";

const empty = { rollNo: "", name: "", age: "", branch: "" };

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(empty);
  const [message, setMessage] = useState("");

  const load = () =>
    getStudents().then(setStudents).catch((e) => setMessage(e.message));

  useEffect(() => { load(); }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await addStudent({ ...form, age: Number(form.age) });
      setForm(empty);
      setMessage("Student added");
      load();
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteStudent(id);
      setMessage("Student deleted");
      load();
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <main>
      <h1>Student Management System</h1>
      <form onSubmit={handleSubmit}>
        {Object.keys(empty).map((key) => (
          <input
            key={key}
            placeholder={key}
            type={key === "age" ? "number" : "text"}
            value={form[key]}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            required
          />
        ))}
        <button>Add Student</button>
      </form>
      <p>{message}</p>
      <h2>Students</h2>
      {students.map((s) => (
        <p key={s._id}>
          {s.rollNo} - {s.name} - {s.age} - {s.branch}{" "}
          <button onClick={() => handleDelete(s._id)}>Delete</button>
        </p>
      ))}
    </main>
  );
}
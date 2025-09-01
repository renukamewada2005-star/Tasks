import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [branch, setBranch] = useState("");

  // Fetch students from backend
  useEffect(() => {
    fetch("http://localhost:5000/students")
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching students:", err);
        setLoading(false);
      });
  }, []);

  // Add student to backend
  const addStudent = () => {
    if (!name || !branch) return alert("Enter both name & branch!");

    fetch("http://localhost:5000/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, branch }),
    })
      .then((res) => res.json())
      .then((newStudent) => {
        setStudents([...students, newStudent]); // update state
        setName("");
        setBranch("");
      });
  };

  return (
    <div className="container">
      <h1>🎓 Student Directory</h1>

      {/* Add Student Form */}
      <div className="form">
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter branch"
          value={branch}
          onChange={(e) => setBranch(e.target.value)}
        />
        <button onClick={addStudent}>Add Student</button>
      </div>

      {/* Student List */}
      {loading ? (
        <p>Loading students...</p>
      ) : (
        <ul className="student-list">
          {students.map((student) => (
            <li key={student.id}>
              <strong>{student.name}</strong> — {student.branch}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;

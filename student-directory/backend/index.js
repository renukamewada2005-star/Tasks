// backend/index.js
const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors()); // allow React frontend to connect
app.use(express.json()); // parse JSON request body

// Sample student data
let students = [
  { id: 1, name: "Jiya Shrichandani", branch: "CSE" },
  { id: 2, name: "Sadiya Khan", branch: "IT" },
  { id: 3, name: "Renuka Mewada", branch: "ECE" },
];

// Get all students
app.get("/students", (req, res) => {
  res.json(students);
});

// Add a new student
app.post("/students", (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    branch: req.body.branch,
  };
  students.push(newStudent);
  res.json(newStudent);
});

app.listen(5000, () => console.log("✅ Backend running at http://localhost:5000"));

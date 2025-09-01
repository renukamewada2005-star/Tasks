const express = require('express');
const app = express();

const students = [
  { id: 1, name: "Alice", age: 20 },
  { id: 2, name: "Bob", age: 21 },
  { id: 3, name: "Charlie", age: 22 }
]
app.get("/students", (req, res) => {
  res.json({students});
});
const PORT = 2000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
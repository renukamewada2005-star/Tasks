import { useState } from "react";
import "./App.css"; // Import CSS file

function App() {
  const [task, setTask] = useState("");     
  const [tasks, setTasks] = useState([]);   

  // Add task
  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask(""); 
  };

  // Clear all tasks
  const clearAll = () => {
    setTasks([]);
  };

  return (
    <div className="container">
      <div className="todo-box">
        <h1>📝 To-Do List</h1>

        {/* Input box */}
        <div className="input-section">
          <input
            type="text"
            value={task}
            placeholder="Enter a task..."
            onChange={(e) => setTask(e.target.value)}
          />
          <button onClick={addTask} className="add-btn">
            Add
          </button>
        </div>

        {/* Render tasks */}
        <ul className="task-list">
          {tasks.map((t, index) => (
            <li key={index}>{t}</li>
          ))}
        </ul>

        {/* Remove button */}
        {tasks.length > 0 && (
          <button onClick={clearAll} className="remove-btn">
            Remove
          </button>
        )}
      </div>
    </div>
  );
}

export default App;

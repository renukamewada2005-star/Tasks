import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  // Counter state
  const [count, setCount] = useState(0);

  // Text state
  const [text, setText] = useState("");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>State Management Example</h1>

      {/* Counter Section */}
      <div style={{ marginBottom: "30px" }}>
        <h2>Counter: {count}</h2>
        <button onClick={() => setCount(count + 1)}>➕ Increase</button>
        <button 
          onClick={() => setCount(count - 1)} 
          style={{ marginLeft: "10px" }}
        >
          ➖ Decrease
        </button>
      </div>

      {/* Live Text Preview Section */}
      <div>
        <h2>Live Text Preview</h2>
        <input
          type="text"
          value={text}
          placeholder="Type something..."
          onChange={(e) => setText(e.target.value)}
        />
        <p style={{ marginTop: "20px" }}>
          You typed: <b>{text}</b>
        </p>
      </div>
    </div>
  );
}

export default App;


import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Greeting from './Greeting' // <-- FIXED: Capitalized G
import './App.css'

function App() {
  // 1. Declare State
  const [count, setCount] = useState(0);
  const [username, setUsername] = useState('');

  // 2. Helper Functions for Interactivity
  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    if (count > 0) setCount(count - 1);
  };

  const isEven = count % 2 === 0;
  const backgroundColor = isEven ? '#89066c' : '#6e0606';

  // 3. Render the UI (JSX)
  return (
    <div
      className="card"
      style={{
        backgroundColor: backgroundColor,
        transition: 'background-color 0.3s ease', // Smoothly transition between colors
        padding: '30px',
        borderRadius: '12px'
      }}>

      <h1>React Basics Playground</h1>

      {/* Dynamic Input: Changes state on every keystroke */}
      <div style={{ margin: '20px 0' }}>
        <input
          type="text"
          placeholder="Type your name..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ padding: '8px', fontSize: '16px', borderRadius: '4px' }}
        />
      </div>

      {/* Passing the 'username' state down to Greeting as a Prop */}
      <Greeting name={username} /> {/* <-- FIXED: Capitalized G */}

      {/* Counter Section */}
      <div style={{ marginTop: '30px' }}>
        <h3>Interactive Counter: {count}</h3>
        <button onClick={handleDecrement} style={{ marginRight: '10px' }}>
          Minus -
        </button>
        <button onClick={handleIncrement}>
          Plus +
        </button>
        <br />
        <button onClick={() => setCount(0)} style={{ marginTop: '10px', backgroundColor: '#ff4747', color: 'white' }}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;
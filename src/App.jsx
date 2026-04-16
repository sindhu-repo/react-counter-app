import React, { useState } from 'react';
import './App.css';

function App() {
  const [count,setCount] = useState(0);
  return (
    <>
    <div className="container">
      <h1 id='title'>React Counter App</h1>
      <label>{count}</label>
      <div className="controls">
        <button onClick={(e) => setCount((c) => c - 1)}>Decrement</button>
        <button onClick={(e) => setCount((c) => c = 0)}>Reset</button>
        <button onClick={(e) => setCount((c) => c + 1)}>Increment</button>
      </div>
    </div>
    </>
  )
}

export default App
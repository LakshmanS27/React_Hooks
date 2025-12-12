import { useState, useRef, useMemo } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  const [sq, setSquare] = useState(0);

  const inputRef = useRef(null);
  const textRef = useRef(null);

  const button_action = () => {
    if (inputRef.current) inputRef.current.focus();
    if (textRef.current) textRef.current.style.color = "blue";
  };

  const square = useMemo(()=>{
    return sq*sq;
  },[sq])

  return (
    <div>

      <h1 ref={textRef} style={{ color: "red" }}>
        Welcome to Counter
      </h1>

      <button onClick={() => setCount(prev => prev + 1)}>
        count is {count}
      </button>

      <div style={{ marginTop: '10px' }}>
        <input type="text" onChange={(e)=>{setSquare(e.target.value)}} ref={inputRef} style={{ marginRight: "10px" }} />
        <button onClick={button_action}>Action Button</button>
        <h2>Sqaure of the number is {square}</h2>
      </div>
    </div>
  );
}

export default App;
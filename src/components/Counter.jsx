import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <h1>Счётчик</h1>

      <h2>{count}</h2>

      <div className="buttons">
        <button onClick={() => setCount(prev => Math.min(prev + 1, 15))}>
          +1
        </button>

        <button onClick={() => setCount(prev => Math.max(prev - 1, 0))}>
          -1
        </button>

        <button onClick={() => setCount(prev => Math.min(prev + 5, 15))}>
          +5
        </button>

        <button onClick={() => setCount(prev => Math.max(prev - 5, 0))}>
          -5
        </button>

        <button onClick={() => setCount(0)}>
          Сброс
        </button>
      </div>
    </div>
  );
}

export default Counter;
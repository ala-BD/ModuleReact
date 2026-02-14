import React, { useState } from 'react';

function Counter({ initialCount = 0, step = 1 }) {
  const [count, setCount] = useState(initialCount);

  const increment = () => {
    setCount(count + step);
  };

  const decrement = () => {
    setCount(count - step);
  };

  const reset = () => {
    setCount(initialCount);
  };

  return (
    <div style={styles.counter}>
      <h2>Compteur : {count}</h2>
      <div>
        <button onClick={increment}>+{step}</button>
        <button onClick={decrement}>-{step}</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

const styles = {
  counter: {
    border: '1px solid #ccc',
    padding: '20px',
    margin: '10px',
    borderRadius: '5px'
  }
};

export default Counter;
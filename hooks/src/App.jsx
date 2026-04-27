import React, { useState } from 'react';

const App = () => {
  const [num, setNum] = useState(0);

  const increment = () => setNum((current) => current + 1);
  const decrement = () => setNum((current) => current - 1);

  return (
    <div className="container">
      <h1>Welcome to the Counter App!</h1>
      <div className="box">
        <h2>{num}</h2>
      </div>
      <div className="buttons-container">
        <button className="buttons" onClick={increment}>Increment</button>
        <button className="buttons" onClick={decrement}>Decrement</button>
      </div>
    </div>
  );
}

export default App;

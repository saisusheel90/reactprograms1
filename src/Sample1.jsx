import React, { useState } from "react";

function Sample1() {
  const [count, setCount] = useState(0);

  return (
      
      <div style={{textAlign: "center" }}>
      <h2>Counter: {count}</h2>
      <br></br>
      <button onClick={() => setCount(count + 1)}style={{ marginRight: "20px" }}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
    </div>
  );
}

export default Sample1;
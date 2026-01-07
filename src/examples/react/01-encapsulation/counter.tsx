import { useState } from "react";

export const Counter = () => {
  const [count, setCount] = useState<number>(0);

  // encapsulated internal behavior
  const increase = () => setCount((prev) => prev + 1);

  return (
    <div>
      <p>{count}</p>
      <button onClick={increase}>+</button>
    </div>
  );
};

import { useState } from "react";

export const Counter = () => {
  // syntax: = [currentValue, setterFunction] = useState(initialValue)
  const [count, setCount] = useState(() => {
    console.log("initializer value");
    return 0;
  });

  console.log("Component rendered count: ", count);

  const handleCount = () => {
    setCount(count + 1);
  };

  return <button onClick={handleCount}>Count: {count}</button>;
};

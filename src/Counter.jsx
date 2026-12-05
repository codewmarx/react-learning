//intro to state
export const Counter = () => {
  let count = 0;

  const handleCount = () => {
    count = count + 1;
    console.log(count);
  };

  return <button onClick={handleCount}>Count: {count}</button>;
};

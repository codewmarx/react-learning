export const CustomButton = ({ text }) => {
  const name = "Marko";

  const handleClick = () => {
    console.log(`Hey ${name}, you just ${text} me.`);
  };

  return <button onClick={handleClick}>{text}</button>;
};

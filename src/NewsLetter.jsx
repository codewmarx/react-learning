import { ActionButton } from "./ActionButton";

export const NewsLetter = () => {
  const handleNews = (e) => {
    alert("Thanks for subscribing!");
    console.log("which button", e.target);
  };
  return (
    <div>
      <h2>What's up?</h2>
      <ActionButton text="Subscribe" onClick={handleNews} />
    </div>
  );
};

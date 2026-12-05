import { useState } from "react";

export const UserDashboard = ({ isPremium }) => {
  const [credits, setCredits] = useState(100);

  if (!isPremium) {
    return <div>Upgrade to premium for more features.</div>;
  }

  const spendCredits = () => {
    setCredits(0);
  };
  return (
    <div>
      <p>You have {credits} credits.</p>
      <button onClick={spendCredits}>Spend Credits</button>
    </div>
  );
};

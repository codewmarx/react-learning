import { useState } from "react";

export const LoginCard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [message, setMessage] = useState("");

  const handleLogin = () => {
    setIsLoggedIn(!isLoggedIn);
  };

  const handleChange = (event) => {
    setMessage(event.target.value);
  };

  return (
    <>
      <button onClick={handleLogin}>{isLoggedIn ? "Login" : "Logout"}</button>
      <br />
      <input
        type="text"
        placeholder="type a message"
        value={message}
        onChange={handleChange}
      />
      <p>{message}</p>
    </>
  );
};

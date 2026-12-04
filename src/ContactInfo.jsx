import { ActionButton } from "./ActionButton";

export const ContactInfo = () => {
  const handleContact = (e) => {
    alert("Sending your message");
    console.log("which button", e.target);
  };

  return (
    <div>
      <h2>Contact us</h2>
      <ActionButton text="Send me a message" onClick={handleContact} />
    </div>
  );
};

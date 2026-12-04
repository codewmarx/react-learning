export const CustomButton = () => {
  const handleClick = (e) => {
    // using event (e)
    console.log("Which button element was clicked?", e.target);
    console.log("Button coordinates?", e.clientX, e.clientY);
    console.log("Which mouse button?", e.button);
    alert("Saved changes successfully!");
  };

  return <button onClick={handleClick}>Save Changes</button>;
};

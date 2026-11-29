export const Alert = ({ children, type = "success" }) => {
  return (
    <div
      className="alert"
      style={{
        backgroundColor: type === "success" ? "#038d35" : "#590438",
        color: type === "success" ? "black" : "#9ba49e",
        fontFamily: "intern",
        padding: "12px 20px",
        borderRadius: "8px",
        marginTop: "15px",
      }}
    >
      {children}
    </div>
  );
};

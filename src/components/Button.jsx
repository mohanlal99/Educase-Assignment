const Button = ({ text, onClick, type = "primary", bgColor, textColor }) => {
  const defaultStyles = type === "primary"
    ? { bg: "var(--color-primary)", text: "white" }
    : { bg: "var(--color-secondary)", text: "black" };

  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: bgColor || defaultStyles.bg,
        color: textColor || defaultStyles.text,
        borderRadius: "6px",
      }}
      className="w-full  py-2  rounded-lg font-rubik font-medium transition cursor-pointer"
    >
      {text}
    </button>
  );
};

export default Button
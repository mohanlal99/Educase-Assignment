import { useState } from "react";

const PAGE_BG = "#F7F8F9";
const PRIMARY = "#6C25FF";

const Input = ({ label, placeholder, type = "text", value, onChange , required}) => {
  const [focused, setFocused] = useState(false);
 
  return (
    <div style={{ position: "relative", width: "100%", marginTop: "8px" }}>
      <label
        style={{
          position: "absolute",
          top: "-7px",
          left: "10px",
          background: PAGE_BG,
          padding: "0 4px",
          fontSize: "12px",
          fontWeight: "500",
          color: PRIMARY,
          lineHeight: "1",
          zIndex: 1,
          pointerEvents: "none",
        }}
        className="font-rubik"
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>
 
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: "100%",
          border: `1.5px solid ${focused ? PRIMARY : "#D1D5DB"}`,
          borderRadius: "6px",
          padding: "8px 14px",
          fontSize: "14px",
          color: "#6B7280",
          background: PAGE_BG,
          outline: "none",
          boxSizing: "border-box",
          transition: "border-color 0.15s",
          fontFamily: "inherit",
        }}
      />
    </div>
  );
};

export default Input
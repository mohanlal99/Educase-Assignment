import { useState } from "react";
import Input from "../components/Input";
import Button from "../components/Button";

const PAGE_BG = "#F7F8F9";
const PRIMARY = "#6C25FF";

const Register = ({ onSubmit }) => {
  const [agency, setAgency] = useState("yes");

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: "375px",
          padding: "20px",
          display: "flex",
        background: PAGE_BG,
          flexDirection: "column",
          boxSizing: "border-box",
        }}
      >
        <h1
          style={{
            fontSize: "28px",
            fontWeight: "700",
            color: "#1D2226",
            lineHeight: "1.3",
            margin: "0 0 28px",
          }}
          className="font-rubik font-medium"
        >
          Create your
          <br />
          PopX account
        </h1>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <Input label="Full Name" placeholder="Marry Doe" required={true}/>
          <Input label="Phone number" placeholder="Marry Doe" type="tel"  required={true}/>
          <Input label="Email address" placeholder="Marry Doe" type="email"  required={true} />
          <Input label="Password " placeholder="Marry Doe" type="password"  required={true} />
          <Input label="Company name" placeholder="Marry Doe" />
        </div>

        {/* Agency Radio */}
        <div style={{ marginTop: "20px" }}>
          <p
            style={{
              fontSize: "14px",
              fontWeight: "500",
              color: "#1D2226",
              marginBottom: "12px",
            }}
          >
            Are you an Agency?  <span className="text-red-500">*</span>
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "28px" }}>
            {["yes", "no"].map((val) => (
              <label
                key={val}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "14px",
                  color: "#374151",
                  cursor: "pointer",
                }}
              >
                {/* Custom radio */}
                <span
                  onClick={() => setAgency(val)}
                  style={{
                    width: "20px",
                    height: "20px",
                    borderRadius: "50%",
                    border: `2px solid ${agency === val ? PRIMARY : "#D1D5DB"}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    flexShrink: 0,
                    transition: "border-color 0.15s",
                  }}
                >
                  {agency === val && (
                    <span
                      style={{
                        width: "10px",
                        height: "10px",
                        borderRadius: "50%",
                        background: PRIMARY,
                        display: "block",
                      }}
                    />
                  )}
                </span>
                {val === "yes" ? "Yes" : "No"}
              </label>
            ))}
          </div>
        </div>

        <div style={{ flex: 1, minHeight: "40px" }} />

        <Button bgColor={"#6C25FF"} text={"Create Account"}/>
      </div>
    </div>
  );
};

export default Register;

import Input from "../components/Input";
import Button from "../components/Button";
import { useState } from "react";

const PAGE_BG = "#F7F8F9";
const PRIMARY = "#6C25FF"; 

export const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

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
          padding: "48px 24px 24px",
          display: "flex",
          backgroundColor: PAGE_BG,
          flexDirection: "column",
        }}
      >
        <h1
          style={{
            fontSize: "28px",
            fontWeight: "700",
            color: "#1D2226",
            lineHeight: "1.3",
            margin: "0 0 8px",
          }}
          className="font-rubik font-medium"
        >
          Signin to your
          <br />
          PopX account
        </h1>

        <p
          style={{
            fontSize: "15px",
            color: "#9CA3AF",
            margin: "0 0 32px",
            lineHeight: "1.5",
          }}
          className="font-rubik"
        >
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <Input
            label="Email Address"
            placeholder="Enter email address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            label="Password"
            placeholder="Enter password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div style={{ marginTop: "32px" }}>
          <Button
            text="Login"
            onClick={onLogin}
            disabled={!email || !password}
            bgColor={email && password ? PRIMARY : "#CBCBCB"}
          />
        </div>
      </div>
    </div>
  );
};
export default Login;

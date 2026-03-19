import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

const Welcome = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex justify-center relative">
      <div className="w-[375px] h-screen bg-[#F7F8F9] flex flex-col item-end justify-end p-5">
        <h1 className="text-2xl font-rubik font-medium">Welcome to PopX</h1>

        <p className="text-gray-500 mt-2 mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <Button
          bgColor="#6C25FF"
          textColor="#FFFFFF"
          onClick={() => navigate("/register")}
          text="Create Account"
        />

        <div className="mt-3">
          <Button
            bgColor="#6C25FF4B"
            textColor="#1D2226"
            onClick={() => navigate("/login")}
            text="Already Registered? Login"
            type="secondary"
          />
        </div>
      </div>
    </div>
  );
};

export default Welcome;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { LoginRequest } from "../../Model/logn.model";
import EmailInput from "../../Components/Common/EmailInput";
import PasswordInput from "../../Components/Common/PasswordInput";
import { login, saveUserInfo } from "./login.service";
import "./login.scss";

const LoginPage = () => {
  const [step, setStep] = useState<"EMAIL" | "PASSWORD">("EMAIL");
  const [email, setEmail] = useState<string>("");
  const [role] = useState<string>("user"); // hardcoded for now
  const navigate = useNavigate();

  const handleEmailNext = (emailValue: string) => {
    setEmail(emailValue);
    setStep("PASSWORD");
  };

 const handlePasswordLogin = async (passwordValue: string) => {
    const credentials: LoginRequest = {
      email,
      password: passwordValue
    };

    try {
      const response = await login(credentials);

      if (response?.token) {
        // Save only what you need for ticket filtering
        localStorage.setItem("user", JSON.stringify({
          username: response.username,
          role: response.role,
          userId: response.userId
        }));

        // Optional: save full info for other usage
        saveUserInfo(response);

        navigate("/dashboard");
      } else {
        alert("Invalid login response.");
      }
    } catch (error: any) {
      alert(error.message || "Login failed. Please check your credentials.");
    }
  };

  return (
    <div className="login-bg">
      <div className="overlay" />
      <div>
        {step === "EMAIL" && <EmailInput onNext={handleEmailNext} />}
        {step === "PASSWORD" && (
          <PasswordInput email={email} onLogin={handlePasswordLogin} />
        )}
      </div>
    </div>
  );
};

export default LoginPage;

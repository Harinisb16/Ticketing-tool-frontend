import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { LoginRequest } from "../../Model/logn.model";
import EmailInput from "../../Components/Common/EmailInput";
import PasswordInput from "../../Components/Common/PasswordInput";
import { login } from "./login.service";
import './login.scss';

const LoginPage = () => {
  const [step, setStep] = useState<"EMAIL" | "PASSWORD">("EMAIL");
  const [email, setEmail] = useState<string>("");
  const navigate = useNavigate();

  const handleEmailNext = (emailValue: string) => {
    setEmail(emailValue);
    setStep("PASSWORD");
  };

  const handlePasswordLogin = async (passwordValue: string) => {
    const credentials: LoginRequest = {
      email,
      password: passwordValue,
    };

    try {
      const response = await login(credentials);
      if (response?.token) {
        localStorage.setItem("token", response.token);
        navigate("/home");
      } else {
        alert("Invalid login response.");
      }
    } catch (error) {
      alert("Login failed. Please check your credentials.");
    }
  };

  return (
    <div className="login-bg">
      <div className="overlay" />
      <div >
        {step === "EMAIL" && <EmailInput onNext={handleEmailNext} />}
        {step === "PASSWORD" && (
          <PasswordInput email={email} onLogin={handlePasswordLogin} />
        )}
      </div>
    </div>
  );
};

export default LoginPage;

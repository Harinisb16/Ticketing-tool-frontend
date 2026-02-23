import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { LoginRequest } from "../../Model/logn.model";
import EmailInput from "../../Components/Common/EmailInput";
import PasswordInput from "../../Components/Common/PasswordInput";
import { login, saveUserInfo } from "./login.service";
import "./login.scss";
console.log("ssssssssss")
const LoginPage = () => {
  
  const [step, setStep] = useState<"EMAIL" | "PASSWORD">("EMAIL");
  const [email, setEmail] = useState<string>("");
  const navigate = useNavigate();

  // Move to password step after entering email
  const handleEmailNext = (emailValue: string) => {
    setEmail(emailValue);
    setStep("PASSWORD");
  };
 
  // Login using password
  const handlePasswordLogin = async (passwordValue: string) => {
   
      //  navigate("/dashboard");
    const credentials: LoginRequest = {
      email,
      password: passwordValue,
    };

    try {
        console.log("LOGIN START");
      const response = await login(credentials);
        console.log("LOGIN RESPONSE ", response);
      console.log(response)
      console.log("hhhhh")

      if (response?.token) {
        console.log("working....s")
        
        // Save essential info in localStorage
       localStorage.setItem(
  "user",
  JSON.stringify({
    token: response.token,
    userId: response.user.userId,
    username: response.user.username,
    role: response.user.role,
  })
);

        localStorage.setItem("token", response.token);

        // Save full info if needed
        saveUserInfo(response);

        // Dispatch event to update authentication state in App
        window.dispatchEvent(new Event("auth-change"));

        // Navigate to dashboard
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
      <div className="login-container">
        {step === "EMAIL" && <EmailInput onNext={handleEmailNext} />}
        {step === "PASSWORD" && (
          <PasswordInput email={email} onLogin={handlePasswordLogin} />
        )}
      </div>
    </div>
  );
};

export default LoginPage;

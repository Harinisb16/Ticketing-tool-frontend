import { useState } from "react";


import logo from "../../assets/M-logo1.png"; 

export default function EmailInput({ onNext }: { onNext: (email: string) => void }) {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) onNext(email);
  };

  return (
    <form onSubmit={handleSubmit} className="login-card">
      <img src={logo} alt="Logo" className="login-logo" />
      <h2 className="login-title">Sign in</h2>
      <input
        type="email"
        className="login-input"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <button type="submit" className="login-button">Next</button>
    </form>
  );
}

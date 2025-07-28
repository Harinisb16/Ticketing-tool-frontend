import { useState, useEffect, useRef } from "react";

import logo from "../../assets/M-logo1.png"; 

export default function PasswordInput({
  email,
  onLogin,
}: {
  email: string;
  onLogin: (password: string) => void;
}) {
  const [password, setPassword] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus(); // autofocus on mount
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.trim()) onLogin(password);
  };

  return (
    <form onSubmit={handleSubmit} className="login-card">
      <img src={logo} alt="ALM Logo" className="login-logo" />
      <h2 className="login-title">Welcome</h2>
      <p className="login-subtext">{email}</p>

      <label htmlFor="password" className="sr-only">Password</label>
      <input
        id="password"
        ref={inputRef}
        type="password"
        className="login-input"
        placeholder="Enter your password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button type="submit" className="login-button">Sign in</button>

      <p className="login-note">
        This is for Mavensi employees only.<br />
        New passwords must be at least 12 characters.<br />
        Check your ALM password policy for more info.
      </p>
    </form>
  );
}

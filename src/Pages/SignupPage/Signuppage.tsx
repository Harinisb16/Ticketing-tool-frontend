import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Signuppage.scss";

const SignupPage = () => {
  const [formData, setFormData] = useState<any>({
    firstName: "",
    lastName: "",
    dob: "",
    gender: "",
    phone: "",
    photo: null,
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, files } = e.target as any;
    setFormData((prev: any) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // call API
    console.log("Signup data:", formData);
    navigate("/login");
  };

  return (
    <div className="signup-bg">
      <div className="signup-card">
        <h2>Create Account</h2>
        <form onSubmit={handleSubmit}>
          <div className="row">
            <input name="firstName" placeholder="First Name" onChange={handleChange} />
            <input name="lastName" placeholder="Last Name" onChange={handleChange} />
          </div>
          <input name="email" type="email" placeholder="Email" onChange={handleChange} />
          <input name="password" type="password" placeholder="Password" onChange={handleChange} />
          <div className="row">
            <input name="dob" type="date" onChange={handleChange} />
            <select name="gender" onChange={handleChange}>
              <option value="">Gender</option>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
            </select>
          </div>
          <input name="phone" type="tel" placeholder="Phone Number" onChange={handleChange} />
          <input name="photo" type="file" accept="image/*" onChange={handleChange} />

          <button type="submit">Sign Up</button>
        </form>
        <p className="switch-link">
          Already have an account? <a onClick={() => navigate("/login")}>Login</a>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;

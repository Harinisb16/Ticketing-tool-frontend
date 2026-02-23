// import { useState } from "react";
//   import { useNavigate } from "react-router-dom";
//   import type { LoginRequest } from "../../Model/logn.model";

//   import "./auth.scss";
//   import { login, saveUserInfo } from "../LoginPage/login.service";


//   const AuthPage = () => {
//     const [isLogin, setIsLogin] = useState(true);
//   const [formData, setFormData] = useState<any>({
//     username: "",
//     firstName: "",
//     lastName: "",
//     email: "",
//     password: "",
//     phone: "",
//     dob: "",
//     gender: "",
//     roleId: 1, // default user role
//     photo: null,
//   });

//     const navigate = useNavigate();

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files && e.target.files[0]) {
//       setFormData({ ...formData, photo: e.target.files[0] });
//     }
//   };
//   const handleSignup = async (e: React.FormEvent) => {
//     e.preventDefault();

//     const data = new FormData();
//     Object.keys(formData).forEach((key) => {
//       data.append(key, formData[key]);
//     });

//     try {
//       const response = await fetch("http://localhost:5000/api/auth/register", {
//         method: "POST",
//         body: data,
//       });

//       if (!response.ok) throw new Error("Signup failed");

//       const result = await response.json();
//       alert("Signup successful!");
//       console.log("User created:", result);

//       // After signup, redirect to login
//       setIsLogin(true);
//     } catch (err: any) {
//       alert(err.message);
//     }
//   };
//   const handleLogin = async (e: React.FormEvent) => {
//     e.preventDefault();
//     const credentials: LoginRequest = {
//       email: formData.email,
//       password: formData.password,
//     };

//     try {
//       const res = await login(credentials);

//      if (res?.token) {
    

//     // 🔑 SAVE TOKEN (THIS WAS MISSING)
//     localStorage.setItem("token", res.token);

//     // Save user info
//     saveUserInfo(res);

//     // Notify app
//     window.dispatchEvent(new Event("auth-change"));
//   console.log("kkkkkkkkk");
//     // Navigate
//     navigate("/dashboard");


//       } else {
//         alert("Invalid login response.");
//       }
//     } catch (error: any) {
//       alert(error.message || "Login failed. Please check your credentials.");
//     }
//   };



//   return (
//     <div className="auth-container">
//       <div className="auth-card">
//         {/* Left side image */}
//         <div className="auth-left">
//             <img className="hero-img" src="/src/assets/logoicons.png" alt="Auth Illustration" />
//           {/* <img className="hero-img" src="/jira-illustration.png" alt="Auth Illustration" /> */}
//         </div>

//         {/* Right side form */}
//         <div className="auth-right">
  
//           {/* <img className="hero-img" src="/src/assets/titlelogo.png" alt="Auth Illustration" /> */}
        
//   <div className="login">
//           <h2>{isLogin ? "Log in to your account" : "Sign up for an account"}</h2>
//           <p>
//             {isLogin ? (
//               <>
//                 Don’t have an account?{" "}
//                 <span onClick={() => setIsLogin(false)}>Sign up</span>
//               </>
//             ) : (
//               <>
//                 Already have an account?{" "}
//                 <span onClick={() => setIsLogin(true)}>Log in</span>
//               </>
//             )}
//           </p>

//           <form onSubmit={isLogin ? handleLogin : handleSignup}>
//             {!isLogin && (
//               <>
//                 <div className="row-fields">
//                   <input type="text" name="username" placeholder="Username" onChange={handleChange} required />
//                   <input type="text" name="phone" placeholder="Phone Number" onChange={handleChange} required />
//                 </div>

//                 <div className="row-fields">
//                   <input type="text" name="firstName" placeholder="First Name" onChange={handleChange} required />
//                   <input type="text" name="lastName" placeholder="Last Name" onChange={handleChange} required />
//                 </div>

//                 <div className="row-fields">
//                   <input type="date" name="dob" onChange={handleChange} required />
//                   <select name="gender" onChange={handleChange} required>
//                     <option value="">Select Gender</option>
//                     <option value="Male">Male</option>
//                     <option value="Female">Female</option>
//                   </select>
//                 </div>

//                 <input type="file" name="photo" accept="image/*" onChange={handleFileChange} required />
//               </>
//             )}

//             <input type="email" name="email" placeholder="Email Address" onChange={handleChange} required />
//             <input type="password" name="password" placeholder="Password" onChange={handleChange} required />

//             <button type="submit" className="btn">
//               {isLogin ? "Login" : "Create Account"}
//             </button>
//           </form>

//           {/* <div className="divider">OR</div> */}

//           <div className="social-login">
//             {/* <button className="google">Continue with Google</button>
//             <button className="facebook">Continue with Facebook</button> */}
//           </div>
//         </div>
//         </div>
//       </div>
//     </div>
//   );

//   };

//   export default AuthPage;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { LoginRequest } from "../../Model/logn.model";
import { login } from "../LoginPage/login.service";
import { useAuth } from "../../Context/AuthContext";
import "./auth.scss";

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState<any>({
    username: "",
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",
    dob: "",
    gender: "",
    roleId: 1,
    photo: null,
  });

  const navigate = useNavigate();
  const { login: authLogin } = useAuth(); // AuthContext

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, photo: e.target.files[0] });
    }
  };

  // ---------------- SIGN UP ----------------
  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",
          body: data,
        }
      );

      if (!response.ok) throw new Error("Signup failed");

      await response.json();
      alert("Signup successful! Please login.");
      setIsLogin(true);
    } catch (err: any) {
      alert(err.message);
    }
  };

  // ---------------- LOGIN ----------------
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const credentials: LoginRequest = {
      email: formData.email,
      password: formData.password,
    };

    try {
      const res = await login(credentials);

      if (!res?.token) {
        alert("Invalid login response");
        return;
      }

      //  ONE CALL → saves token + decodes role + sets user
      authLogin(res.token);

      navigate("/dashboard");
    } catch (error: any) {
      alert(error.message || "Login failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        {/* Left image */}
        <div className="auth-left">
          <img
            className="hero-img"
            src="/src/assets/logoicons.png"
            alt="Auth"
          />
        </div>

        {/* Right form */}
        <div className="auth-right">
          <div className="login">
            <h2>{isLogin ? "Log in to your account" : "Sign up"}</h2>

            <p>
              {isLogin ? (
                <>
                  Don’t have an account?{" "}
                  <span onClick={() => setIsLogin(false)}>Sign up</span>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <span onClick={() => setIsLogin(true)}>Log in</span>
                </>
              )}
            </p>

            <form onSubmit={isLogin ? handleLogin : handleSignup}>
              {!isLogin && (
                <>
                  <div className="row-fields">
                    <input
                      type="text"
                      name="username"
                      placeholder="Username"
                      onChange={handleChange}
                      required
                    />
                    <input
                      type="text"
                      name="phone"
                      placeholder="Phone"
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="row-fields">
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First Name"
                      onChange={handleChange}
                      required
                    />
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last Name"
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="row-fields">
                    <input
                      type="date"
                      name="dob"
                      onChange={handleChange}
                      required
                    />
                    <select
                      name="gender"
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>

                  <input
                    type="file"
                    name="photo"
                    accept="image/*"
                    onChange={handleFileChange}
                    required
                  />
                </>
              )}

              <input
                type="email"
                name="email"
                placeholder="Email"
                onChange={handleChange}
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                onChange={handleChange}
                required
              />

              <button type="submit" className="btn">
                {isLogin ? "Login" : "Create Account"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;

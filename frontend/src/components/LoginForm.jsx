import React, { useState } from "react";
import "../styles/LoginForm.css";

const LoginForm = () => {
  const [inputs, setInputs] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const handleChange = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    // API call goes here
    setError("");
    alert("Logged In! (API logic to be added)");
  };
  return (
    <div className="auth-card dark">
      <h2>Welcome Back</h2>
      <form onSubmit={handleSubmit}>
        <label>Email or Username</label>
        <input
          name="email"
          value={inputs.email}
          onChange={handleChange}
          required
        />
        <label>Password</label>
        <input
          name="password"
          type="password"
          value={inputs.password}
          onChange={handleChange}
          required
        />
        <div className="forgot-row">
          <a href="/forgot-password">Forgot Password?</a>
        </div>
        {error && <div className="form-error">{error}</div>}
        <button type="submit" className="btn">
          Login
        </button>
      </form>
      <div className="auth-foot">
        Don't have an account? <a href="/register">Sign Up</a>
      </div>
    </div>
  );
};

export default LoginForm;

import React, { useState } from "react";
import "../styles/RegistrationForm.css";

const RegistrationForm = () => {
  const [inputs, setInputs] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });
  const [error, setError] = useState("");
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setInputs((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputs.password !== inputs.confirmPassword)
      return setError("Passwords do not match!");
    if (!inputs.terms) return setError("You must agree to terms!");
    // API call can go here
    setError("");
    alert("Registered! (API logic to be added)");
  };
  return (
    <div className="auth-card">
      <h2>Create Your Account</h2>
      <p>Welcome to TurfPro! Let’s get you started.</p>
      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          name="name"
          value={inputs.name}
          onChange={handleChange}
          required
        />
        <label>Email Address</label>
        <input
          name="email"
          type="email"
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
        <label>Confirm Password</label>
        <input
          name="confirmPassword"
          type="password"
          value={inputs.confirmPassword}
          onChange={handleChange}
          required
        />
        <div className="terms-row">
          <input
            name="terms"
            type="checkbox"
            checked={inputs.terms}
            onChange={handleChange}
          />
          <span>
            I agree to the <a href="/terms">Terms</a> &{" "}
            <a href="/privacy">Privacy Policy</a>.
          </span>
        </div>
        {error && <div className="form-error">{error}</div>}
        <button type="submit" className="btn">
          Create Account
        </button>
      </form>
      <div className="auth-foot">
        Already have an account? <a href="/login">Log In</a>
      </div>
    </div>
  );
};

export default RegistrationForm;

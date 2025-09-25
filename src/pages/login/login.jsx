import React from "react";
import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="form-container">
      <form className="form-card">
        <h2>Login</h2>
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <button type="submit" className="btn">Login</button>
        <p>
          Don’t have an account? <Link to="/register">Sign Up</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;

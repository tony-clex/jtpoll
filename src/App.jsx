import React from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import Login from "./pages/login/login";
import Register from "./pages/register/register";
import "./App.css";


function App() {
  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <h2 className="logo">Pollify</h2>
          <div>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="nav-link">Sign Up</Link>
          </div>
        </nav>

        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function NavBar() {
  const { user, logout } = useContext(AuthContext);
  const nav = useNavigate();

  function onLogout() {
    logout();
    nav("/");
  }

  return (
    <div className="header">
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <Link to="/" style={{ textDecoration: "none" }}>
          <h3 style={{ margin: 0 }}>DocTime</h3>
        </Link>
        {user && <div className="small-muted">Welcome, {user.name}</div>}
      </div>

      <div className="navbar">
        {!user && (
          <>
            <Link to="/" className="btn secondary">Login</Link>
            <Link to="/register" className="btn">Register</Link>
          </>
        )}

        {user && user.role === "patient" && (
          <>
            <Link to="/home" className="btn secondary">Home</Link>
            <button onClick={onLogout} className="btn">Logout</button>
          </>
        )}

        {user && user.role === "doctor" && (
          <>
            <Link to="/dashboard" className="btn secondary">Dashboard</Link>
            <button onClick={onLogout} className="btn">Logout</button>
          </>
        )}
      </div>
    </div>
  );
}

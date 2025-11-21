import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function LoginPage() {
  const { login, setUser } = useContext(AuthContext);
  const nav = useNavigate();

  const [activeRole, setActiveRole] = useState("patient"); // patient, doctor, admin
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const [adminUser, setAdminUser] = useState("");
  const [adminPass, setAdminPass] = useState("");
  const [adminErr, setAdminErr] = useState("");

  const handleUserLogin = (e) => {
    e.preventDefault();
    setErr("");
    const res = login(email.trim(), password);
    if (!res.success) return setErr(res.message);
    if (res.user.role === "doctor") nav("/dashboard");
    else nav("/home");
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    setAdminErr("");
    if (adminUser === "admin" && adminPass === "admin123") {
      const admin = { id: "admin_1", name: "Admin", role: "admin" };
      setUser(admin);
      nav("/admin");
    } else setAdminErr("Invalid admin credentials");
  };

  return (
    <div className="container">
      {/* ===== Welcome Message ===== */}
      <div className="header" style={{ textAlign: "center", marginBottom: 20 }}>
        <h1 style={{ margin: 0, color: "#2c3e50" }}>Welcome Doctime</h1>
        <h3 style={{ margin: 0, color: "#16a085" }}>in AB Diagnostic Center</h3>
      </div>

      <div className="header">
        <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
          <button className={`btn ${activeRole === "patient" ? "" : "secondary"}`} onClick={() => setActiveRole("patient")}>Patient</button>
          <button className={`btn ${activeRole === "doctor" ? "" : "secondary"}`} onClick={() => setActiveRole("doctor")}>Doctor</button>
          <button className={`btn ${activeRole === "admin" ? "" : "secondary"}`} onClick={() => setActiveRole("admin")}>Admin</button>
        </div>
      </div>

      <div className="card" style={{ marginTop: 20 }}>
        {activeRole === "patient" || activeRole === "doctor" ? (
          <form onSubmit={handleUserLogin}>
            <div className="form-row">
              <label>Email</label>
              <input className="input" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div className="form-row">
              <label>Password</label>
              <input type="password" className="input" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
            {err && <div style={{ color: "red" }}>{err}</div>}
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <button className="btn" type="submit">Login</button>
              <button type="button" className="btn secondary" onClick={() => nav("/register")}>Register</button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleAdminLogin}>
            <div className="form-row">
              <label>Username</label>
              <input className="input" value={adminUser} onChange={e => setAdminUser(e.target.value)} required />
            </div>
            <div className="form-row">
              <label>Password</label>
              <input type="password" className="input" value={adminPass} onChange={e => setAdminPass(e.target.value)} required />
            </div>
            {adminErr && <div style={{ color: "red" }}>{adminErr}</div>}
            <button className="btn" type="submit" style={{ marginTop: 8 }}>Login as Admin</button>
          </form>
        )}
      </div>
    </div>
  );
}

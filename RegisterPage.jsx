import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

/**
 * Doctor form fields: name, doctorId, doctorType, email, password, confirm
 * Patient form fields: name, age, address, email, phone, password, confirm
 */
export default function RegisterPage() {
  const { register } = useContext(AuthContext);
  const nav = useNavigate();
  const [role, setRole] = useState("patient");
  const [form, setForm] = useState({});
  const [err, setErr] = useState("");

  function setField(k,v) {
    setForm((s)=>({...s,[k]:v}));
  }

  function validateEmail(email){ return /.+@.+\..+/.test(email); }
  function validatePhone(ph){ return /^\d{6,15}$/.test(ph); }

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    const common = {
      name: (form.name || "").trim(),
      email: (form.email || "").trim(),
      password: form.password,
      role,
    };

    if (!common.name) { setErr("Name required"); return; }
    if (!validateEmail(common.email)) { setErr("Valid email required"); return; }
    if (!common.password || common.password.length < 4) { setErr("Password min 4 chars"); return; }
    if (form.password !== form.confirmPassword) { setErr("Password and confirm do not match"); return; }

    if (role === "doctor") {
      if (!form.doctorId || !form.doctorType) { setErr("Doctor ID and type are required"); return; }
      const payload = { ...common, doctorId: form.doctorId.trim(), doctorType: form.doctorType.trim() };
      const res = register(payload);
      if (!res.success) setErr(res.message);
      else nav("/dashboard");
    } else {
      // patient
      if (!form.age || isNaN(Number(form.age))) { setErr("Valid age required"); return; }
      if (!form.address) { setErr("Address required"); return; }
      if (!validatePhone(form.phone || "")) { setErr("Valid phone (digits only, 6-15 digits)"); return; }
      const payload = { ...common, age: form.age.trim(), address: form.address.trim(), phone: form.phone.trim() };
      const res = register(payload);
      if (!res.success) setErr(res.message);
      else nav("/home");
    }
  }

  return (
    <div className="container">
      <div className="header">
        <h2>Register</h2>
        <div className="small-muted">Choose role</div>
      </div>

      <div className="card">
        <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
          <button className={`btn ${role==="patient" ? "" : "secondary"}`} onClick={()=>setRole("patient")}>Patient</button>
          <button className={`btn ${role==="doctor" ? "" : "secondary"}`} onClick={()=>setRole("doctor")}>Doctor</button>
        </div>

        <form onSubmit={onSubmit}>
          <div className="form-row">
            <label className="small">Full Name</label>
            <input className="input" value={form.name||""} onChange={e=>setField("name", e.target.value)} required />
          </div>

          {role === "doctor" ? (
            <>
              <div className="form-row">
                <label className="small">Doctor ID</label>
                <input className="input" value={form.doctorId||""} onChange={e=>setField("doctorId", e.target.value)} required />
              </div>
              <div className="form-row">
                <label className="small">Doctor Type (e.g. Cardiology)</label>
                <input className="input" value={form.doctorType||""} onChange={e=>setField("doctorType", e.target.value)} required />
              </div>
            </>
          ) : (
            <>
              <div className="form-row">
                <label className="small">Age</label>
                <input className="input" value={form.age||""} onChange={e=>setField("age", e.target.value)} required />
              </div>
              <div className="form-row">
                <label className="small">Address</label>
                <input className="input" value={form.address||""} onChange={e=>setField("address", e.target.value)} required />
              </div>
              <div className="form-row">
                <label className="small">Phone (digits only)</label>
                <input className="input" value={form.phone||""} onChange={e=>setField("phone", e.target.value)} required />
              </div>
            </>
          )}

          <div className="form-row">
            <label className="small">Email</label>
            <input className="input" value={form.email||""} onChange={e=>setField("email", e.target.value)} required />
          </div>

          <div className="form-row">
            <label className="small">Password</label>
            <input type="password" className="input" value={form.password||""} onChange={e=>setField("password", e.target.value)} required />
          </div>

          <div className="form-row">
            <label className="small">Confirm Password</label>
            <input type="password" className="input" value={form.confirmPassword||""} onChange={e=>setField("confirmPassword", e.target.value)} required />
          </div>

          {err && <div style={{ color: "red", marginBottom: 8 }}>{err}</div>}

          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn" type="submit">Register</button>
            <button type="button" className="btn secondary" onClick={()=>nav("/")}>Back to Login</button>
          </div>
        </form>
      </div>
    </div>
  );
}

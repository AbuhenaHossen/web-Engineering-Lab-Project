import React from "react";
import { Link, useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import { getAllDoctorTypes } from "../utils/storage";

export default function HomePage() {
  const types = getAllDoctorTypes();
  const nav = useNavigate();

  return (
    <div className="container">
      <NavBar />

      {/* My Profile, HelpDesk & Tests Buttons */}
      <div style={{ display: "flex", gap: 8, margin: "12px 0" }}>
        <button className="btn" onClick={() => nav("/my-profile")}>My Profile</button>
        <button className="btn secondary" onClick={() => nav("/helpdesk")}>HelpDesk</button>
        <button className="btn secondary" onClick={() => nav("/tests")}>Medical Tests</button>
      </div>

      <div className="card">
        <h2 className="card-title">Find a doctor</h2>
        <div className="small-muted">Choose a speciality</div>

        <div style={{ marginTop: 12 }} className="grid grid-cols-3">
          {types.length === 0 && <div>No doctor types available yet.</div>}
          {types.map((t) => (
            <Link
              key={t}
              to={`/doctors/${encodeURIComponent(t)}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div className="card type-card">
                <div style={{ fontWeight: 700 }}>{t}</div>
                <div className="small-muted">See doctors in {t}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="footer">
        Tip: Register as a doctor to add available times.
      </div>
    </div>
  );
}

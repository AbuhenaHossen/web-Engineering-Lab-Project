import React from "react";
import { useParams, Link } from "react-router-dom";
import NavBar from "../components/NavBar";
import { getDoctorsByType } from "../utils/storage";

export default function DoctorList() {
  const { type } = useParams();
  const decoded = decodeURIComponent(type || "");
  const doctors = getDoctorsByType(decoded);

  return (
    <div className="container">
      <NavBar />
      <div className="card">
        <h2 className="card-title">Doctors — {decoded}</h2>
        {doctors.length === 0 && <div className="note">No doctors registered for this type.</div>}
        <div style={{ marginTop: 12, display: "grid", gap: 10 }}>
          {doctors.map((d) => (
            <div key={d.id} className="doctor-card card">
              <div>
                <div style={{ fontWeight: 700 }}>{d.name}</div>
                <div className="small-muted">ID: {d.doctorId} • {d.doctorType}</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <Link to={`/doctor/${d.id}`} className="btn">View profile</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

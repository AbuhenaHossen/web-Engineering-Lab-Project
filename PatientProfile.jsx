import React, { useContext, useEffect, useState } from "react";
import NavBar from "../components/NavBar";
import { AuthContext } from "../context/AuthContext";

export default function PatientProfile() {
  const { user } = useContext(AuthContext);
  const [patient, setPatient] = useState(null);

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("da_users") || "[]");
    const p = users.find(u => u.id === user.id && u.role === "patient");
    if (!p) return;

    // Collect all prescriptions from all doctors
    const allPrescriptions = [];
    users.filter(u => u.role === "doctor").forEach(d => {
      (d.availableSlots || []).forEach(slot => {
        if (slot.patientId === user.id && slot.prescription) {
          allPrescriptions.push({
            doctor: d.name,
            date: slot.date,
            time: slot.time,
            prescription: slot.prescription // array of medicine objects
          });
        }
      });
    });

    p.prescriptions = allPrescriptions;
    setPatient(p);
  }, [user]);

  if (!patient) return (
    <div className="container">
      <NavBar />
      <div className="card">Patient not found.</div>
    </div>
  );

  return (
    <div className="container">
      <NavBar />
      <div className="card">
        <h2>My Profile</h2>
        <div><strong>Name:</strong> {patient.name}</div>
        <div><strong>Age:</strong> {patient.age}</div>
        <div><strong>Email:</strong> {patient.email}</div>
        <div><strong>Phone:</strong> {patient.phone}</div>
        <div><strong>Address:</strong> {patient.address}</div>

        <div style={{ marginTop: 12 }}>
          <h3>Prescriptions</h3>
          {patient.prescriptions?.length > 0 ? (
            patient.prescriptions.map((p, i) => (
              <div key={i} className="card" style={{ padding: 8, marginBottom: 8 }}>
                <strong>{p.doctor} — {p.date} at {p.time}</strong>
                <ul>
                  {p.prescription.map((m, idx) => (
                    <li key={idx}>
                      {m.name} ({m.type}) - {m.mg}, {m.time}
                    </li>
                  ))}
                </ul>
              </div>
            ))
          ) : (
            <div className="note">No prescriptions yet.</div>
          )}
        </div>
      </div>
    </div>
  );
}

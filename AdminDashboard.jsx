import React, { useState, useEffect } from "react";
import NavBar from "../components/NavBar";
import { loadUsers, saveUsers } from "../utils/storage";

export default function AdminDashboard() {
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    const users = loadUsers();
    setDoctors(users.filter(u => u.role === "doctor"));
    setPatients(users.filter(u => u.role === "patient"));
  }, []);

  function removeUser(userId) {
    if (window.confirm("Are you sure you want to remove this user?")) {
      const users = loadUsers().filter(u => u.id !== userId);
      saveUsers(users);
      setDoctors(users.filter(u => u.role === "doctor"));
      setPatients(users.filter(u => u.role === "patient"));
    }
  }

  return (
    <div className="container">
      <NavBar />
      <div className="card">
        <h2>Admin Dashboard</h2>

        <h3>Doctors</h3>
        {doctors.length === 0 && <div className="note">No doctors registered</div>}
        {doctors.map(d => (
          <div key={d.id} className="card" style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
            <div>
              <div><strong>{d.name}</strong></div>
              <div className="small-muted">ID: {d.doctorId} • Type: {d.doctorType}</div>
            </div>
            <button className="btn secondary" onClick={() => removeUser(d.id)}>Remove</button>
          </div>
        ))}

        <h3 style={{ marginTop: 12 }}>Patients</h3>
        {patients.length === 0 && <div className="note">No patients registered</div>}
        {patients.map(p => (
          <div key={p.id} className="card" style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
            <div>
              <div><strong>{p.name}</strong></div>
              <div className="small-muted">Age: {p.age} • Phone: {p.phone}</div>
              <div className="small-muted">Email: {p.email}</div>
            </div>
            <button className="btn secondary" onClick={() => removeUser(p.id)}>Remove</button>
          </div>
        ))}
      </div>
    </div>
  );
}

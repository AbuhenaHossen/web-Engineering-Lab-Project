import React, { useEffect, useState } from "react";
import NavBar from "../components/NavBar";
import { loadUsers, saveUsers } from "../utils/storage";

export default function AdminPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadAllUsers();
  }, []);

  function loadAllUsers() {
    const all = loadUsers();
    setUsers(all);
  }

  function handleRemove(userId) {
    if (!window.confirm("Are you sure you want to remove this user?")) return;
    const filtered = users.filter(u => u.id !== userId);
    saveUsers(filtered);
    setUsers(filtered);
  }

  const doctors = users.filter(u => u.role === "doctor");
  const patients = users.filter(u => u.role === "patient");

  return (
    <div className="container">
      <NavBar />
      <div className="card">
        <h2>Admin Panel</h2>
        <div className="small-muted">Manage registered users</div>

        <hr style={{ margin: "12px 0" }} />

        <h3>Doctors</h3>
        {doctors.length === 0 && <div className="note">No doctors registered.</div>}
        {doctors.map(d => (
          <div key={d.id} className="card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div><strong>{d.name}</strong> ({d.doctorType})</div>
              <div className="small-muted">ID: {d.doctorId} • Email: {d.email}</div>
            </div>
            <button className="btn secondary" onClick={() => handleRemove(d.id)}>Remove</button>
          </div>
        ))}

        <h3 style={{ marginTop: 20 }}>Patients</h3>
        {patients.length === 0 && <div className="note">No patients registered.</div>}
        {patients.map(p => (
          <div key={p.id} className="card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div><strong>{p.name}</strong> (Age: {p.age})</div>
              <div className="small-muted">Address: {p.address} • Phone: {p.phone} • Email: {p.email}</div>
            </div>
            <button className="btn secondary" onClick={() => handleRemove(p.id)}>Remove</button>
          </div>
        ))}
      </div>
    </div>
  );
}

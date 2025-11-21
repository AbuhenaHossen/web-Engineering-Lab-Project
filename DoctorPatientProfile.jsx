import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import NavBar from "../components/NavBar";
import { updateUser } from "../utils/storage";

export default function DoctorPatientProfile() {
  const { patientId } = useParams();
  const [patient, setPatient] = useState(null);
  const [medicine, setMedicine] = useState("");
  const [type, setType] = useState("");
  const [mg, setMg] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("da_users") || "[]");
    const p = users.find(u => u.id === patientId);
    if (p) setPatient(p);
  }, [patientId]);

  const addPrescription = (e) => {
    e.preventDefault();
    if (!medicine || !type || !mg || !time) return;

    const newPresc = { medicine, type, mg, time, doctor: "Dr." };
    patient.prescriptions = patient.prescriptions ? [...patient.prescriptions, newPresc] : [newPresc];

    updateUser(patient);
    setPatient({ ...patient });
    setMedicine(""); setType(""); setMg(""); setTime("");
  };

  if (!patient) return <div className="container"><NavBar /><div className="card">Patient not found</div></div>;

  return (
    <div className="container">
      <NavBar />
      <div className="card">
        <h2>{patient.name} Profile</h2>
        <div><strong>Age:</strong> {patient.age}</div>
        <div><strong>Email:</strong> {patient.email}</div>
        <div><strong>Phone:</strong> {patient.phone}</div>
        <div><strong>Address:</strong> {patient.address}</div>

        <h3 style={{ marginTop: 12 }}>Prescriptions</h3>
        {patient.prescriptions?.length > 0 ? (
          <ul>
            {patient.prescriptions.map((p, i) => (
              <li key={i}>{p.medicine} ({p.type}) - {p.mg} mg - {p.time}</li>
            ))}
          </ul>
        ) : <div className="note">No prescriptions yet.</div>}

        <h3 style={{ marginTop: 12 }}>Add Prescription</h3>
        <form onSubmit={addPrescription} style={{ display: "grid", gap: 8 }}>
          <input placeholder="Medicine Name" value={medicine} onChange={e => setMedicine(e.target.value)} className="input" />
          <input placeholder="Type" value={type} onChange={e => setType(e.target.value)} className="input" />
          <input placeholder="mg" value={mg} onChange={e => setMg(e.target.value)} className="input" />
          <input placeholder="Time" value={time} onChange={e => setTime(e.target.value)} className="input" />
          <button className="btn" type="submit">Add Prescription</button>
        </form>
      </div>
    </div>
  );
}

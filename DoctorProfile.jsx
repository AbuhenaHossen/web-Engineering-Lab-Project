import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import NavBar from "../components/NavBar";
import TimeSlotGrid from "../components/TimeSlotGrid";
import { getDoctorById, bookSlot, cancelSlot, updateUser } from "../utils/storage";
import { AuthContext } from "../context/AuthContext";

export default function DoctorProfile() {
  const { id } = useParams();
  const { user, refresh } = useContext(AuthContext);
  const [doctor, setDoctor] = useState(null);
  const [msg, setMsg] = useState("");
  const [payments, setPayments] = useState({}); // track paid slots

  function load() {
    const d = getDoctorById(id);
    setDoctor(d);
    // initialize payment status for booked slots
    const paidState = {};
    (d?.availableSlots || []).forEach(s => {
      if (s.status === "booked") paidState[s.id] = false;
    });
    setPayments(paidState);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line
  }, [id]);

  async function handleBook(slotId) {
    if (!user || user.role !== "patient") {
      setMsg("Only patients can book slots.");
      return;
    }
    const res = bookSlot(id, slotId, user.id);
    if (!res.success) setMsg(res.message);
    else {
      setMsg("Booked successfully. You can now pay.");
      load();
    }
    refresh();
    setTimeout(() => setMsg(""), 2500);
  }

  async function handleCancel(slotId) {
    const byDoctor = user.role === "doctor" && user.id === id;
    const res = cancelSlot(id, slotId, user.id, byDoctor);
    if (!res.success) setMsg(res.message);
    else {
      setMsg("Cancelled.");
      load();
    }
    refresh();
    setTimeout(() => setMsg(""), 2500);
  }

  function handlePay(slotId) {
    setPayments(prev => ({ ...prev, [slotId]: true }));
    setMsg("Payment successful for the slot!");
    setTimeout(() => setMsg(""), 2500);
  }

  async function handleDelete(slotId) {
    setMsg("Please use Dashboard to manage slots.");
    setTimeout(() => setMsg(""), 2000);
  }

  if (!doctor) return (
    <div className="container">
      <NavBar />
      <div className="card">Doctor not found.</div>
    </div>
  );

  return (
    <div className="container">
      <NavBar />

      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div>
            <h2>{doctor.name}</h2>
            <div className="small-muted">ID: {doctor.doctorId} • {doctor.doctorType}</div>
            <div className="small">Email: {doctor.email}</div>
          </div>
        </div>

        <hr style={{ margin: "12px 0" }} />

        <h3 className="small-muted">Available times</h3>
        <TimeSlotGrid
          slots={doctor.availableSlots || []}
          currentUser={user}
          onBook={handleBook}
          onCancel={handleCancel}
          onDelete={handleDelete}
        />

        <h3 style={{ marginTop: 12 }}>Payment</h3>
        <div>
          {(doctor.availableSlots || []).filter(s => s.status === "booked" && s.patientId === user?.id).map(s => (
            <div key={s.id} className="card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
              <div>{s.date} • {s.time}</div>
              <div>
                {payments[s.id] ? (
                  <span style={{ color: "green", fontWeight: 600 }}>Paid</span>
                ) : (
                  <button className="btn" onClick={() => handlePay(s.id)}>Pay Now</button>
                )}
              </div>
            </div>
          ))}
          {Object.keys(payments).length === 0 && <div className="note">No payment required.</div>}
        </div>

        {msg && <div style={{ marginTop: 8, color: "green" }}>{msg}</div>}
      </div>
    </div>
  );
}

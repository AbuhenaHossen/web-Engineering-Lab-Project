import React, { useContext, useEffect, useState } from "react";
import NavBar from "../components/NavBar";
import { AuthContext } from "../context/AuthContext";
import {
  getDoctorById,
  getBookedSlotsForDoctor,
  updateUser,
  deleteSlot,
  addSlot,
} from "../utils/storage";
import TimeSlotGrid from "../components/TimeSlotGrid";
import { Link } from "react-router-dom";

export default function DoctorDashboard() {
  const { user, refresh } = useContext(AuthContext);
  const [doctor, setDoctor] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (user && user.role === "doctor") {
      const d = getDoctorById(user.id);
      setDoctor(d);
    }
  }, [user]);

  function load() {
    const d = getDoctorById(user.id);
    setDoctor(d);
  }

  function handleAdd(e) {
    e.preventDefault();
    if (!date || !time) {
      setMsg("Date and time required");
      return;
    }
    const res = addSlot(user.id, date, time);
    if (!res.success) setMsg(res.message || "Error adding slot");
    else {
      setMsg("Slot added");
      setDate("");
      setTime("");
      load();
    }
    refresh();
    setTimeout(() => setMsg(""), 2000);
  }

  function handleDelete(slotId) {
    const ok = deleteSlot(user.id, slotId);
    if (ok.success) {
      setMsg("Slot deleted");
      load();
      refresh();
    } else setMsg("Delete failed");
    setTimeout(() => setMsg(""), 2000);
  }

  function handleCancel(slotId) {
    const d = getDoctorById(user.id);
    const slot = (d.availableSlots || []).find((s) => s.id === slotId);
    if (!slot) {
      setMsg("Slot not found");
      return;
    }
    if (slot.status !== "booked") {
      setMsg("Slot not booked");
      return;
    }
    slot.status = "available";
    slot.patientId = null;
    updateUser(d);
    setMsg("Booking canceled");
    load();
    refresh();
    setTimeout(() => setMsg(""), 2000);
  }

  if (!user || user.role !== "doctor") {
    return (
      <div className="container">
        <NavBar />
        <div className="card">
          Access denied. Only doctors can access dashboard.
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <NavBar />
      <div className="card">
        <h2>Doctor Dashboard</h2>
        <div className="small-muted">Manage your available times & bookings</div>

        <hr style={{ margin: "12px 0" }} />

        {/* Add slot */}
        <div style={{ marginBottom: 12 }}>
          <form
            onSubmit={handleAdd}
            style={{ display: "flex", gap: 8, alignItems: "center" }}
          >
            <input
              type="date"
              className="input"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
            <input
              type="time"
              className="input"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
            <button className="btn">Add time</button>
          </form>
        </div>

        {msg && <div style={{ color: "green", marginBottom: 8 }}>{msg}</div>}

        <h3 className="small-muted">All slots</h3>
        <TimeSlotGrid
          slots={doctor?.availableSlots || []}
          currentUser={user}
          onBook={() => {}}
          onCancel={handleCancel}
          onDelete={handleDelete}
        />

        <h3 style={{ marginTop: 12 }}>Booked appointments</h3>
        <div style={{ display: "grid", gap: 8 }}>
          {getBookedSlotsForDoctor(user.id).length === 0 && (
            <div className="note">No booked appointments</div>
          )}
          {getBookedSlotsForDoctor(user.id).map((s) => {
            const patient = JSON.parse(localStorage.getItem("da_users") || "[]").find(
              (u) => u.id === s.patientId
            );
            return (
              <div key={s.id} className="card">
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ fontWeight: 700 }}>
                      {s.date} • {s.time}
                    </div>
                    <div className="small-muted">Patient ID: {s.patientId}</div>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button
                      className="btn secondary"
                      onClick={() => handleCancel(s.id)}
                    >
                      Cancel booking
                    </button>
                    {patient && (
                      <Link
                        to={`/doctor/patient/${patient.id}`}
                        className="btn"
                      >
                        View Profile
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

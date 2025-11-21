import React from "react";

/**
 * Props:
 * - slots: array of {id, date, time, status, patientId}
 * - currentUser: user object (may be null)
 * - onBook( slotId )
 * - onCancel( slotId )
 * - onDelete(slotId) // for doctors to remove a slot
 */
export default function TimeSlotGrid({ slots = [], currentUser, onBook, onCancel, onDelete }) {
  // group slots by date
  const grouped = slots.reduce((acc, s) => {
    acc[s.date] = acc[s.date] || [];
    acc[s.date].push(s);
    return acc;
  }, {});

  const dates = Object.keys(grouped).sort();

  return (
    <div>
      {dates.length === 0 && <div className="note">No time slots available.</div>}
      <div className="columns">
        {dates.map((date) => (
          <div key={date} className="card date-column">
            <div style={{ fontWeight: 600 }}>{date}</div>
            <div style={{ marginTop: 8 }}>
              {grouped[date].sort((a,b)=> a.time.localeCompare(b.time)).map(slot => {
                const isBooked = slot.status === "booked";
                const bookedByYou = currentUser && isBooked && slot.patientId === currentUser.id;
                const youAreDoctor = currentUser && currentUser.role === "doctor";
                return (
                  <div key={slot.id} className={`slot ${isBooked ? "booked" : "available"}`}>
                    <div>
                      <div style={{ fontWeight: 600 }}>{slot.time}</div>
                      <div className="small-muted">{isBooked ? "Booked" : "Available"}</div>
                    </div>

                    <div className="actions">
                      {!isBooked && currentUser && currentUser.role === "patient" && (
                        <button className="btn" onClick={() => onBook(slot.id)}>Book</button>
                      )}

                      {isBooked && bookedByYou && (
                        <button className="btn secondary" onClick={() => onCancel(slot.id)}>Cancel</button>
                      )}

                      {isBooked && !bookedByYou && currentUser && youAreDoctor && (
                        <button className="btn secondary" onClick={() => onCancel(slot.id)}>Cancel</button>
                      )}

                      {!isBooked && currentUser && youAreDoctor && (
                        <>
                          <button className="btn secondary" onClick={() => onDelete(slot.id)}>Delete</button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

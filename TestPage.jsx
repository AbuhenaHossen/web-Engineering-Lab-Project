import React, { useState, useContext, useEffect } from "react";
import NavBar from "../components/NavBar";
import { AuthContext } from "../context/AuthContext";

// Sample medical tests
const TESTS = [
  { id: "t1", name: "Complete Blood Count", price: 200 },
  { id: "t2", name: "Blood Sugar", price: 150 },
  { id: "t3", name: "Lipid Profile", price: 350 },
  { id: "t4", name: "Thyroid Panel", price: 400 },
  { id: "t5", name: "Liver Function Test", price: 300 },
  { id: "t6", name: "Kidney Function Test", price: 300 },
  { id: "t7", name: "Vitamin D Test", price: 250 },
  { id: "t8", name: "Iron Studies", price: 220 },
  { id: "t9", name: "Electrolytes", price: 180 },
  { id: "t10", name: "Urine Analysis", price: 120 },
  { id: "t11", name: "HIV Test", price: 500 },
  { id: "t12", name: "Hepatitis B & C", price: 550 },
  { id: "t13", name: "COVID-19 PCR", price: 600 },
  { id: "t14", name: "COVID-19 Antibody", price: 350 },
  { id: "t15", name: "CRP Test", price: 200 },
  { id: "t16", name: "ESR Test", price: 150 },
  { id: "t17", name: "Urine Culture", price: 400 },
  { id: "t18", name: "Stool Test", price: 180 },
  { id: "t19", name: "Allergy Test", price: 700 },
  { id: "t20", name: "Pregnancy Test", price: 100 },
];

export default function MedicalTestsPage() {
  const { user } = useContext(AuthContext);
  const [bookedTests, setBookedTests] = useState([]);

  // Load booked tests from localStorage
  useEffect(() => {
    if (user && user.role === "patient") {
      const patientsTests = JSON.parse(localStorage.getItem("da_tests") || "[]");
      const userTests = patientsTests.filter(t => t.patientId === user.id);
      setBookedTests(userTests.map(t => t.testId));
    }
  }, [user]);

  function handleBook(test) {
    if (!user || user.role !== "patient") return alert("Only patients can book tests");

    const allTests = JSON.parse(localStorage.getItem("da_tests") || "[]");
    allTests.push({ patientId: user.id, testId: test.id, bookedAt: new Date().toISOString() });
    localStorage.setItem("da_tests", JSON.stringify(allTests));
    setBookedTests(prev => [...prev, test.id]);
    alert(`Booked ${test.name} successfully!`);
  }

  return (
    <div className="container">
      <NavBar />
      <div className="card">
        <h2>Available Medical Tests</h2>
        <div className="grid" style={{ gap: 8 }}>
          {TESTS.map(test => (
            <div key={test.id} className="card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: 8 }}>
              <div>
                <strong>{test.name}</strong> - ৳{test.price}
              </div>
              <div>
                {bookedTests.includes(test.id) ? (
                  <span style={{ color: "green", fontWeight: 600 }}>Booked</span>
                ) : (
                  <button className="btn" onClick={() => handleBook(test)}>Book</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

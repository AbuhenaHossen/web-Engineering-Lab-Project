import React from "react";
import NavBar from "../components/NavBar";

export default function HelpDesk() {
  return (
    <div className="container">
      <NavBar />
      <div className="card">
        <h2>Helpdesk</h2>
        <p>For any assistance, contact us:</p>
        <ul>
          <li>Phone: +880123456789</li>
          <li>Email: support@abdiagnostic.com</li>
        </ul>
      </div>
    </div>
  );
}

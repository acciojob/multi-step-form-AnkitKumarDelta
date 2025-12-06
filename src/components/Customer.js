import React, { useState } from "react";

export default function Customer({ prev, next, submit, handleSubmit, handlenext, handleprev }) {
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");

  return (
    <div id="step1" style={{ backgroundColor: "#C8ECF7", width: "250px", height: "250px", margin: "20px", borderRadius: "30px", padding: "20px" }}>
      <h2 style={{ color: "#084C62" }}>Customer Details</h2>

      <form style={{ display: "flex", flexDirection: "column" }}>
        <p style={{ display: "block", color: "#598293ff" }}>First Name:</p>
        <input type="text" id="first_name" value={fname} onChange={(e) => setFname(e.target.value)} style={{ width: "150px" }} />

        <p style={{ display: "block", color: "#598293ff" }}>Last Name:</p>
        <input type="text" id="last_name" value={lname} onChange={(e) => setLname(e.target.value)} style={{ width: "150px" }} />
      </form>

      {prev && <button id="prev" onClick={handleprev}>Previous</button>}
      {next && <button id="next" onClick={handlenext}>Next</button>}
      {submit && <button id="submit" onClick={handleSubmit}>Submit</button>}
    </div>
  );
}

import React from "react";
import "../styles/Dashboard.css";

const WorkerTable = () => {
  const workers = [
    { id: 1, name: "Ravi", job: "Electrician", wage: 700, status: "Present" },
    { id: 2, name: "Kumar", job: "Painter", wage: 650, status: "Absent" },
    { id: 3, name: "Arjun", job: "Plumber", wage: 800, status: "Present" },
  ];

  return (
    <table className="worker-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Job</th>
          <th>Wage (₹)</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {workers.map((w) => (
          <tr key={w.id}>
            <td>{w.id}</td>
            <td>{w.name}</td>
            <td>{w.job}</td>
            <td>{w.wage}</td>
            <td className={w.status === "Present" ? "present" : "absent"}>
              {w.status}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default WorkerTable;

import React from "react";

const StudentsCard = () => {

  const departments = [
    { name: "CSE", count: 650 },
    { name: "ECE", count: 540 },
    { name: "MECH", count: 420 },
    { name: "CIVIL", count: 380 },
    { name: "IT", count: 466 }
  ];

  const totalStudents = departments.reduce((t, d) => t + d.count, 0);

  return (
    <div className="card">
      <h3>Total Students</h3>
      <h1>{totalStudents}</h1>

      {departments.map((dept, i) => (
        <p key={i}>{dept.name} : {dept.count}</p>
      ))}
    </div>
  );
};

export default StudentsCard;
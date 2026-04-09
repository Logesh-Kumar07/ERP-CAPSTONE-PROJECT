import React, { useEffect, useState } from "react";
import "./MyClasses.css";

function MyClasses() {
  const departments = ["CS", "CT", "IT", "BCOM", "BCA", "BBA"];

  const [department, setDepartment] = useState("");
  const [students, setStudents] = useState([]);

  // Load students from localStorage
  useEffect(() => {
    const storedStudents =
      JSON.parse(localStorage.getItem("students")) || [];
    setStudents(storedStudents);
  }, []);

  // Filter students by department
  const filteredStudents = students.filter(
    (s) => s.department === department
  );

  // Group by year
  const firstYear = filteredStudents.filter((s) => s.year === "1st Year");
  const secondYear = filteredStudents.filter((s) => s.year === "2nd Year");
  const thirdYear = filteredStudents.filter((s) => s.year === "3rd Year");

  return (
    <div className="myClassesPage">
      <h2>My Classes</h2>

      <div className="deptSelect">
        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        >
          <option value="">Select Department</option>
          {departments.map((dept, index) => (
            <option key={index} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      {/* 1st Year */}
      <div className="yearBox">
        <h3>1st Year</h3>
        {firstYear.length === 0 ? (
          <p>No Students</p>
        ) : (
          firstYear.map((s, index) => (
            <div key={index} className="studentCard">
              {s.id} - {s.name}
            </div>
          ))
        )}
      </div>

      {/* 2nd Year */}
      <div className="yearBox">
        <h3>2nd Year</h3>
        {secondYear.length === 0 ? (
          <p>No Students</p>
        ) : (
          secondYear.map((s, index) => (
            <div key={index} className="studentCard">
              {s.id} - {s.name}
            </div>
          ))
        )}
      </div>

      {/* 3rd Year */}
      <div className="yearBox">
        <h3>3rd Year</h3>
        {thirdYear.length === 0 ? (
          <p>No Students</p>
        ) : (
          thirdYear.map((s, index) => (
            <div key={index} className="studentCard">
              {s.id} - {s.name}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MyClasses;
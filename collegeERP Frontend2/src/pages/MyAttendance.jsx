import React, { useEffect, useState } from "react";

const MyAttendance = () => {

  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState("");

  const [present, setPresent] = useState(0);
  const [totalDays, setTotalDays] = useState(0);

  // 🔹 Load students
  useEffect(() => {
    let storedStudents =
      JSON.parse(localStorage.getItem("students")) || [];

    if (!Array.isArray(storedStudents)) {
      storedStudents = [];
    }

    setStudents(storedStudents);
  }, []);

  // 🔹 Calculate attendance
  const calculateAttendance = (studentId) => {

    let attendance =
      JSON.parse(localStorage.getItem("attendance")) || [];

    if (!Array.isArray(attendance)) {
      attendance = Object.values(attendance);
    }

    // 🔥 filter this student records
    const myRecords = attendance.filter(
      (a) => a.studentId === studentId
    );

    const presentCount = myRecords.filter(
      (a) => a.status === "Present"
    ).length;

    setPresent(presentCount);
    setTotalDays(myRecords.length);
  };

  // 🔹 When student changes
  useEffect(() => {
    if (selectedStudent) {
      calculateAttendance(selectedStudent);
    }
  }, [selectedStudent]);

  // 🔹 When attendance updates
  useEffect(() => {

    const handleUpdate = () => {
      if (selectedStudent) {
        calculateAttendance(selectedStudent);
      }
    };

    window.addEventListener("attendanceUpdated", handleUpdate);

    return () => {
      window.removeEventListener("attendanceUpdated", handleUpdate);
    };

  }, [selectedStudent]);

  const absent = totalDays - present;

  const percent =
    totalDays > 0
      ? Math.round((present / totalDays) * 100)
      : 0;

  return (

    <div className="faculty-dashboard">

      <h1 className="page-title">My Attendance</h1>

      {/* 🔥 Select Student */}
      <select
        value={selectedStudent}
        onChange={(e) => setSelectedStudent(e.target.value)}
        style={{ padding: "10px", marginBottom: "20px" }}
      >
        <option value="">Select Student</option>

        {students.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name}
          </option>
        ))}
      </select>

      {/* 🔹 Stats */}
      <div className="stats-grid">

        <div className="card">
          <h3>Total Days</h3>
          <h1>{totalDays}</h1>
        </div>

        <div className="card">
          <h3>Days Present</h3>
          <h1 style={{ color: "green" }}>{present}</h1>
        </div>

        <div className="card">
          <h3>Days Absent</h3>
          <h1 style={{ color: "red" }}>{absent}</h1>
        </div>

      </div>

      <div className="card">
        <h3>Attendance Percentage</h3>
        <h1 style={{ fontSize: "40px" }}>
          {percent}%
        </h1>
      </div>

    </div>
  );
};

export default MyAttendance;
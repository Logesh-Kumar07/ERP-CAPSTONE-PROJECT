import React, { useEffect, useState } from "react";
import { Download } from "lucide-react";

const Results = () => {

  const [students, setStudents] = useState([]);
  const [marks, setMarks] = useState({});

  useEffect(() => {
    const studentData =
      JSON.parse(localStorage.getItem("students")) || [];

    const marksData =
      JSON.parse(localStorage.getItem("marks")) || {};

    setStudents(studentData);
    setMarks(marksData);
  }, []);

  // 🔥 DOWNLOAD FUNCTION
  const handleDownload = () => {

    if (students.length === 0) {
      alert("No data to download");
      return;
    }

    let csvContent = "Student Name,Marks\n";

    students.forEach((stu) => {
      const studentMarks = marks[stu.id] || "Not Assigned";
      csvContent += `${stu.name},${studentMarks}\n`;
    });

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "Student_Results.csv";
    link.click();

    window.URL.revokeObjectURL(url);
  };

  return (

    <div style={pageStyle}>

      {/* Overlay */}
      <div style={overlayStyle}>

        {/* Header */}
        <div style={headerStyle}>

          <div>
            <h1 style={titleStyle}>Student Results</h1>
            <p style={subtitleStyle}>Marks entered by faculty</p>
          </div>

          <button style={buttonStyle} onClick={handleDownload}>
            <Download size={18} />
            <span>Download</span>
          </button>

        </div>

        {/* Card */}
        <div style={cardStyle}>

          <div style={{ overflowX: "auto" }}>

            <table style={tableStyle}>

              <thead>
                <tr>
                  <th style={thStyle}>Student Name</th>
                  <th style={thStyle}>Marks</th>
                </tr>
              </thead>

              <tbody>

                {students.length === 0 ? (
                  <tr>
                    <td colSpan="2" style={{ textAlign: "center", padding: "20px" }}>
                      No Students Found
                    </td>
                  </tr>
                ) : (
                  students.map((stu, index) => (

                    <tr key={index} style={rowStyle}>

                      <td style={tdStyle}>{stu.name}</td>

                      <td style={tdStyle}>
                        <span style={
                          marks[stu.id]
                            ? badgeSuccess
                            : badgeDanger
                        }>
                          {marks[stu.id]
                            ? marks[stu.id]
                            : "Not Assigned"}
                        </span>
                      </td>

                    </tr>

                  ))
                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>

  );
};

/* 🔥 STYLES */

// Background image
const pageStyle = {
  minHeight: "100vh",
  backgroundImage:
    "url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f')",
  backgroundSize: "cover",
  backgroundPosition: "center"
};

// Overlay
const overlayStyle = {
  minHeight: "100vh",
  backgroundColor: "rgba(0,0,0,0.6)",
  padding: "30px"
};

// Header
const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "20px",
  color: "#fff",
  flexWrap: "wrap"
};

const titleStyle = {
  fontSize: "28px",
  marginBottom: "5px"
};

const subtitleStyle = {
  color: "#cbd5f5"
};

// Button
const buttonStyle = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  padding: "10px 15px",
  border: "none",
  borderRadius: "8px",
  background: "#3b82f6",
  color: "#fff",
  cursor: "pointer"
};

// Card
const cardStyle = {
  background: "#ffffff",
  borderRadius: "15px",
  padding: "20px",
  boxShadow: "0 4px 20px rgba(0,0,0,0.2)"
};

// Table
const tableStyle = {
  width: "100%",
  borderCollapse: "collapse"
};

const thStyle = {
  textAlign: "left",
  padding: "10px",
  borderBottom: "2px solid #ddd"
};

const tdStyle = {
  padding: "10px"
};

const rowStyle = {
  borderBottom: "1px solid #eee"
};

// Badges
const badgeSuccess = {
  background: "#22c55e",
  color: "#fff",
  padding: "5px 10px",
  borderRadius: "8px"
};

const badgeDanger = {
  background: "#ef4444",
  color: "#fff",
  padding: "5px 10px",
  borderRadius: "8px"
};

export default Results;
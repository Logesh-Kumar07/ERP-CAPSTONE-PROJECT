// import React from "react";
// import StatCard from "../components/StatCard";
// import { BookOpen, CheckSquare, Award } from "lucide-react";

// const StudentDashboard = ({ student, workingDays = 100 }) => {

// if (!student) {
// return <h2>No Student Data</h2>;
// }

// /* Attendance calculation */

// const presentDays = student.presentDays || 0;
// const absentDays = workingDays - presentDays;

// const attendancePercent = Math.round(
// (presentDays / workingDays) * 100
// );

// return (

// <div className="faculty-dashboard">

// <div className="page-header">

// <div>

// <h1 className="page-title">Student Dashboard</h1>

// <p className="page-subtitle">
// Welcome, {student.name}! Here is your academic overview.
// </p>

// </div>

// </div>


// {/* STATS */}

// <div className="stats-grid">

// <StatCard
// title="Overall Attendance"
// value={`${attendancePercent}%`}
// icon={CheckSquare}
// />

// <StatCard
// title="Marks Percentage"
// value={`${student.marks || 0}%`}
// icon={Award}
// />

// <StatCard
// title="Department"
// value={student.department}
// icon={BookOpen}
// />

// </div>



// {/* DASHBOARD GRID */}

// <div className="dashboard-grid">

// {/* STUDENT DETAILS */}

// <div className="card schedule-card">

// <div className="card-header">
// <h3>Student Details</h3>
// </div>

// <div className="schedule-list">

// <div className="schedule-item">

// <div className="schedule-details">

// <h4>ID : {student.id}</h4>

// <p>Department : {student.department}</p>

// <p>Year : {student.year}</p>

// <p>Working Days : {workingDays}</p>

// <p>Days Present : {presentDays}</p>

// <p>Days Absent : {absentDays}</p>

// </div>

// </div>

// </div>

// </div>



// {/* PERFORMANCE */}

// <div className="card recent-activity">

// <div className="card-header">

// <h3>Performance</h3>

// </div>

// <div className="schedule-list border-l-none">

// <div
// className="schedule-item"
// style={{ borderLeft: "4px solid var(--success)" }}
// >

// <div className="schedule-details w-full">

// <h4>Attendance Status</h4>

// <p>{attendancePercent}% Attendance</p>

// </div>

// </div>


// <div
// className="schedule-item"
// style={{ borderLeft: "4px solid var(--warning)" }}
// >

// <div className="schedule-details w-full">

// <h4>Marks Status</h4>

// <p>{student.marks || 0}% Marks</p>

// </div>

// </div>

// </div>

// </div>

// </div>

// </div>

// );

// };

// export default StudentDashboard;

import React from "react";
import {
PieChart,
Pie,
Cell,
Tooltip,
BarChart,
Bar,
XAxis,
YAxis,
CartesianGrid,
Legend
} from "recharts";

const StudentDashboard = ({ student }) => {

if (!student) {
return <h2>No Student Data</h2>;
}

/* Attendance Calculation */

const workingDays = 100;

const presentDays = student.presentDays || 0;

const absentDays = workingDays - presentDays;

const attendancePercent = Math.round(
(presentDays / workingDays) * 100
);

/* Attendance Chart Data */

const attendanceData = [
{ name: "Present", value: presentDays },
{ name: "Absent", value: absentDays }
];

/* Marks Data */

const marksData = [
{ subject: "CN", marks: 85 },
{ subject: "SE", marks: 78 },
{ subject: "AI", marks: 82 },
{ subject: "DBMS", marks: 75 }
];

return (

<div style={{ padding: "30px" }}>

<h1>Student Dashboard</h1>

<h3>Welcome {student.name}</h3>


{/* Profile Section */}

<div style={{
display:"flex",
gap:"20px",
marginTop:"20px"
}}>

<div className="card">
<h3>Student Profile</h3>

<p><b>ID :</b> {student.id}</p>
<p><b>Department :</b> {student.department}</p>
<p><b>Year :</b> {student.year}</p>

</div>


<div className="card">

<h3>Attendance</h3>

<p>Working Days : {workingDays}</p>
<p>Present : {presentDays}</p>
<p>Absent : {absentDays}</p>
<p><b>{attendancePercent}%</b></p>

</div>

</div>


{/* Charts */}

<div style={{
display:"flex",
gap:"40px",
marginTop:"40px"
}}>

{/* Pie Chart */}

<div>

<h3>Attendance Chart</h3>

<PieChart width={300} height={300}>

<Pie
data={attendanceData}
dataKey="value"
outerRadius={100}
label
>

<Cell fill="#4CAF50" />
<Cell fill="#FF5252" />

</Pie>

<Tooltip/>

</PieChart>

</div>


{/* Marks Chart */}

<div>

<h3>Marks Performance</h3>

<BarChart
width={400}
height={300}
data={marksData}
>

<CartesianGrid strokeDasharray="3 3" />

<XAxis dataKey="subject" />

<YAxis />

<Tooltip />

<Legend />

<Bar dataKey="marks" fill="#3B82F6" />

</BarChart>

</div>

</div>

</div>

);

};

export default StudentDashboard;
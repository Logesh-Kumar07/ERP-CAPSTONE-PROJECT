import React, { useEffect, useState } from "react";
import "./FacultyDashboard.css";

import {
Chart as ChartJS,
CategoryScale,
LinearScale,
BarElement,
ArcElement,
Title,
Tooltip,
Legend
} from "chart.js";

import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
CategoryScale,
LinearScale,
BarElement,
ArcElement,
Title,
Tooltip,
Legend
);

function FacultyDashboard() {

const [totalStudents,setTotalStudents] = useState(0);
const [presentStudents,setPresentStudents] = useState(0);

useEffect(()=>{

// load students
const students =
JSON.parse(localStorage.getItem("students")) || [];

setTotalStudents(students.length);


// load attendance
const attendance =
JSON.parse(localStorage.getItem("attendance")) || {};

const present =
Object.values(attendance).filter(v=>v==="Present").length;

setPresentStudents(present);

},[]);


const attendancePercent =
totalStudents === 0
? 0
: Math.round((presentStudents / totalStudents) * 100);


// BAR GRAPH

const barData = {
labels: ["Unit 1","Unit 2","Unit 3","Unit 4"],
datasets: [
{
label: "Average Marks",
data: [65,72,80,75],
backgroundColor: "#3b82f6"
}
]
};


// PIE CHART

const pieData = {
labels: ["Present","Absent"],
datasets: [
{
data: [presentStudents, totalStudents - presentStudents],
backgroundColor: ["#22c55e","#ef4444"]
}
]
};


return (

<div className="faculty-dashboard">

<h2>Faculty Dashboard</h2>

<div className="stats-grid">

<div className="stat-card">
<h4>Total Students</h4>
<p>{totalStudents}</p>
</div>

<div className="stat-card">
<h4>Present Today</h4>
<p>{presentStudents}</p>
</div>

<div className="stat-card">
<h4>Attendance %</h4>
<p>{attendancePercent}%</p>
</div>

</div>


<div className="dashboard-grid">


<div className="chart-card">

<div className="card-header">
<h3>Student Performance</h3>
</div>

<div className="chart-container">
<Bar data={barData}/>
</div>

</div>



<div className="chart-card">

<div className="card-header">
<h3>Attendance Chart</h3>
</div>

<div className="chart-container">
<Pie data={pieData}/>
</div>

</div>

</div>

</div>

);

}

export default FacultyDashboard;
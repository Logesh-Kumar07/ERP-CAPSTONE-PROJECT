import React, { useEffect, useState } from "react";
import "./AdminDashboard.css";

function AdminDashboard() {

const [students,setStudents] = useState([]);
const [faculty,setFaculty] = useState([]);
const [departments,setDepartments] = useState({});
const [avgAttendance,setAvgAttendance] = useState(0);

useEffect(()=>{

const studentData =
JSON.parse(localStorage.getItem("students")) || [];

const facultyData =
JSON.parse(localStorage.getItem("faculty")) || [];

setStudents(studentData);
setFaculty(facultyData);

calculateDepartments(studentData);
calculateAttendance(studentData);

},[]);



const calculateDepartments = (data)=>{

let dept = {};

data.forEach((s)=>{

const department = s.department || "Unknown";

if(!dept[department]){
dept[department] = 0;
}

dept[department]++;

});

setDepartments(dept);

};


const calculateAttendance = (data)=>{

let total = 0;

data.forEach((s)=>{
total += Number(s.attendance || 0);
});

if(data.length > 0){
setAvgAttendance((total/data.length).toFixed(1));
}

};


return(

<div className="dashboard">

<h1 className="title">Admin Dashboard</h1>

<div className="cards">

<div className="card">
<h3>Total Students</h3>
<h1>{students.length}</h1>
<p>Students in system</p>
</div>

<div className="card">
<h3>Total Faculty</h3>
<h1>{faculty.length}</h1>
<p>Faculty members</p>
</div>

<div className="card">
<h3>Active Courses</h3>
<h1>12</h1>
<p>Available courses</p>
</div>

<div className="card">
<h3>Avg Attendance</h3>
<h1>{avgAttendance}%</h1>
<p>Overall attendance</p>
</div>

</div>



<div className="departmentSection">

<h2>Department Wise Students</h2>

<table>

<thead>
<tr>
<th>Department</th>
<th>Total Students</th>
</tr>
</thead>

<tbody>

{Object.keys(departments).map((dept,index)=>(
<tr key={index}>
<td>{dept}</td>
<td>{departments[dept]}</td>
</tr>
))}

</tbody>

</table>

</div>

</div>

)

}

export default AdminDashboard;
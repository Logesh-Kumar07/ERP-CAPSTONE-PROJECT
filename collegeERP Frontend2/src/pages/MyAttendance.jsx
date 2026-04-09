import React, { useEffect, useState } from "react";

const MyAttendance = () => {

const workingDays = 100;

const [student,setStudent] = useState(null);

useEffect(()=>{

const user =
JSON.parse(localStorage.getItem("user"));

const students =
JSON.parse(localStorage.getItem("students")) || [];

const currentStudent =
students.find(s => s.name === user?.name);

setStudent(currentStudent);

},[]);


if(!student){
return <h2>No Data</h2>;
}

/* safe values */

const present = student.presentDays || 0;

const absent = workingDays - present;

const percent =
Math.round((present / workingDays) * 100);


return(

<div className="faculty-dashboard">

<h1 className="page-title">My Attendance</h1>

<div className="stats-grid">

<div className="card">

<h3>Working Days</h3>

<h1>{workingDays}</h1>

</div>


<div className="card">

<h3>Days Present</h3>

<h1 style={{color:"green"}}>{present}</h1>

</div>


<div className="card">

<h3>Days Absent</h3>

<h1 style={{color:"red"}}>{absent}</h1>

</div>

</div>


<div className="card">

<h3>Attendance Percentage</h3>

<h1 style={{fontSize:"40px"}}>

{percent}%

</h1>

</div>

</div>

);

};

export default MyAttendance;
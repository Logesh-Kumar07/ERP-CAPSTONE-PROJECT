import React, { useEffect, useState } from "react";

const MyAttendance = () => {

const workingDays = 100;

const [present,setPresent] = useState(0);

useEffect(()=>{

const user =
JSON.parse(localStorage.getItem("user"));

/* get attendance */

let attendance =
JSON.parse(localStorage.getItem("attendance")) || [];

/* fix error if object */

if(!Array.isArray(attendance)){
attendance = Object.values(attendance);
}

/* count present */

const myPresent =
attendance.filter(
a => a.studentId === user?.id && a.status === "Present"
).length;

setPresent(myPresent);

},[]);


/* calculations */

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
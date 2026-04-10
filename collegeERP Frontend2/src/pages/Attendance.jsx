import React, { useState, useEffect } from "react";
import "./Attendance.css";

function Attendance(){

const departments = ["CS","CT","IT","BCOM","BCA","BBA"];
const years = ["1st Year","2nd Year","3rd Year"];

const [department,setDepartment] = useState("");
const [year,setYear] = useState("");
const [students,setStudents] = useState([]);
const [attendance,setAttendance] = useState({});

useEffect(()=>{

const storedStudents =
JSON.parse(localStorage.getItem("students")) || [];

setStudents(storedStudents);

},[]);




const filteredStudents =
students.filter(
s => s.department === department &&
(year === "" || s.year === year)
);




const markAttendance = (id,status)=>{

setAttendance(prev => ({
...prev,
[id]:status
}));

};




const presentCount =
Object.values(attendance).filter(v=>v==="Present").length;

const absentCount =
Object.values(attendance).filter(v=>v==="Absent").length;




const handleDone = ()=>{

if(!department || !year){
alert("Select Department and Year");
return;
}

if(Object.keys(attendance).length === 0){
alert("Mark attendance first");
return;
}

const oldAttendance =
JSON.parse(localStorage.getItem("attendance")) || [];

const today = new Date().toLocaleDateString();

const newRecords = Object.keys(attendance).map((id)=>({

studentId:id,
status:attendance[id],
date:today,
department:department,
year:year

}));

const updatedAttendance = [...oldAttendance,...newRecords];

localStorage.setItem(
"attendance",
JSON.stringify(updatedAttendance)
);

alert("Attendance Saved Successfully");

setAttendance({});

};


return(

<div className="attendancePage">

<div className="attendanceContainer">

<h2>Attendance</h2>


{/* filters */}

<div className="filterBox">

<select
value={department}
onChange={(e)=>setDepartment(e.target.value)}
>

<option value="">Select Department</option>

{departments.map((d,i)=>(
<option key={i} value={d}>{d}</option>
))}

</select>


<select
value={year}
onChange={(e)=>setYear(e.target.value)}
>

<option value="">Select Year</option>

{years.map((y,i)=>(
<option key={i} value={y}>{y}</option>
))}

</select>

</div>


{/* summary */}

<div className="summaryBox">

<div className="presentSummary">
Present : {presentCount}
</div>

<div className="absentSummary">
Absent : {absentCount}
</div>

</div>


{/* student list */}

<div className="yearBox">

{filteredStudents.length===0 ?

<p>No Students Found</p>

:

filteredStudents.map((s,i)=>(

<div key={i} className="attendanceRow">

<span>{s.id} - {s.name}</span>

<div>

<button
className={`presentBtn ${
attendance[s.id]==="Present" ? "active" : ""
}`}
onClick={()=>markAttendance(s.id,"Present")}
>
Present
</button>

<button
className={`absentBtn ${
attendance[s.id]==="Absent" ? "active" : ""
}`}
onClick={()=>markAttendance(s.id,"Absent")}
>
Absent
</button>

</div>

</div>

))

}

</div>


<button
type="button"
className="doneBtn"
onClick={handleDone}
>

Done

</button>

</div>

</div>

);

}

export default Attendance;
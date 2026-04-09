import React, { useState, useEffect } from "react";
import "./UploadMarks.css";

function UploadMarks({ students }) {

const departments = ["CS","CT","IT","BCOM","BCA","BBA"];
const years = ["1st Year","2nd Year","3rd Year"];

const [department,setDepartment] = useState("");
const [year,setYear] = useState("");
const [marks,setMarks] = useState({});

const [allStudents,setAllStudents] = useState([]);


// Load students from localStorage if prop empty
useEffect(()=>{

if(students && students.length > 0){

setAllStudents(students);

}else{

const storedStudents =
JSON.parse(localStorage.getItem("students")) || [];

setAllStudents(storedStudents);

}

},[students]);


// grade calculation
const getGrade = (mark)=>{

if(mark >= 90) return "A+";
if(mark >= 80) return "A";
if(mark >= 70) return "B";
if(mark >= 60) return "C";
if(mark >= 50) return "D";

return "F";

};


// filter students
const filteredStudents =
allStudents
.filter(
(s)=>
s.department === department &&
s.year === year
)
.sort((a,b)=>{

const order = {
"1st Year":1,
"2nd Year":2,
"3rd Year":3
};

return order[a.year] - order[b.year];

});


// update marks
const handleMarkChange = (id,value)=>{

setMarks({
...marks,
[id]:Number(value)
});

};


// statistics
const marksArray = Object.values(marks);

const average =
marksArray.length > 0
? Math.round(
marksArray.reduce((a,b)=>a+b,0) /
marksArray.length
)
: 0;

const maxMark =
marksArray.length > 0
? Math.max(...marksArray)
: 0;


// save marks
const saveMarks = ()=>{

localStorage.setItem(
"marks",
JSON.stringify(marks)
);

alert("Marks Saved Successfully");

};


// export csv
const exportCSV = ()=>{

let csv = "ID,Name,Marks,Grade\n";

filteredStudents.forEach(s=>{

const m = marks[s.id] || 0;

csv += `${s.id},${s.name},${m},${getGrade(m)}\n`;

});

const blob = new Blob([csv]);

const url = window.URL.createObjectURL(blob);

const a = document.createElement("a");

a.href = url;
a.download = "marks.csv";

a.click();

};


return (

<div className="marksPage">

<h2>Upload Marks</h2>


{/* Filters */}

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


{/* Stats */}

<div className="marksStats">

<div>Average : {average}</div>

<div>Top Score : {maxMark}</div>

<div>Total Students : {filteredStudents.length}</div>

</div>


{/* Student Table */}

<div className="marksTable">

{filteredStudents.length === 0 ?

<p>No Students Found</p>

:

filteredStudents.map((s,i)=>{

const m = marks[s.id] || 0;

return(

<div
key={i}
className={`marksRow
${m===maxMark ? "topperRow" : ""}
${m<40 && m!==0 ? "failRow" : ""}
`}
>

<span>{s.id} - {s.name}</span>

<input
type="number"
placeholder="Enter Marks"
value={marks[s.id] || ""}
onChange={(e)=>handleMarkChange(s.id,e.target.value)}
/>

<span className="gradeBox">
{m ? getGrade(m) : "-"}
</span>

</div>

);

})

}

</div>


{/* Buttons */}

<div className="marksButtons">

<button onClick={saveMarks}>
Save Marks
</button>

<button onClick={exportCSV}>
Download CSV
</button>

</div>


</div>

);

}

export default UploadMarks;
import React, { useEffect, useState } from 'react';
import { Download } from 'lucide-react';

const Results = () => {

const [students,setStudents] = useState([]);
const [marks,setMarks] = useState({});

useEffect(()=>{

const studentData =
JSON.parse(localStorage.getItem("students")) || [];

const marksData =
JSON.parse(localStorage.getItem("marks")) || {};

setStudents(studentData);
setMarks(marksData);

},[]);

return (

<div className="management-page">

<div className="page-header">

<div>
<h1 className="page-title">Student Results</h1>
<p className="page-subtitle">Marks entered by faculty</p>
</div>

<button className="btn btn-primary">
<Download size={18} />
<span>Download Results</span>
</button>

</div>

<div className="data-card card">

<div className="table-container">

<table>

<thead>

<tr>
<th>Student Name</th>
<th>Marks</th>
</tr>

</thead>

<tbody>

{students.map((stu,index)=>(

<tr key={index}>

<td>{stu.name}</td>

<td>

<span className="badge badge-primary">
{marks[stu.id] ? marks[stu.id] : "Not Assigned"}
</span>

</td>

</tr>

))}

</tbody>

</table>

</div>

</div>

</div>

);

};

export default Results;
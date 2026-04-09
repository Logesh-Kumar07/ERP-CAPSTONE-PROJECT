import React, { useState } from "react";

function AddStudent({students,setStudents}) {

const [student, setStudent] = useState({
name:"",
registerNo:"",
department:"",
class:""
});

const handleChange = (e) => {
setStudent({...student,[e.target.name]:e.target.value});
};

const handleSubmit = (e) => {
e.preventDefault();

// Check duplication
const exists = students.find(s => s.registerNo === student.registerNo);
if(exists){
alert("Student already added!");
return;
}

// Add to global state
setStudents([...students,{...student,id:Date.now()}]);
alert("Student Added");
setStudent({name:"",registerNo:"",department:"",class:""});
};

return (
<div style={{padding:"20px"}}>
<h2>Add Student (Admin Only)</h2>
<form onSubmit={handleSubmit}>

<input type="text" name="name" placeholder="Name" value={student.name} onChange={handleChange} required />
<br/><br/>
<input type="text" name="registerNo" placeholder="Register Number" value={student.registerNo} onChange={handleChange} required />
<br/><br/>

<select name="department" value={student.department} onChange={handleChange} required>
<option value="">Select Department</option>
<option>CS</option>
<option>IT</option>
<option>CT</option>
<option>BCA</option>
<option>BBA</option>
<option>BCOM</option>
</select>
<br/><br/>

<select name="class" value={student.class} onChange={handleChange} required>
<option value="">Select Class</option>
<option>CS-A</option>
<option>CS-B</option>
<option>IT-A</option>
<option>IT-B</option>
<option>BCA-A</option>
<option>BBA-A</option>
<option>BCOM-A</option>
</select>
<br/><br/>

<button type="submit">Add Student</button>
</form>
</div>
);
}

export default AddStudent;
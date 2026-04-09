import React, { useState, useEffect } from "react";
import "./Students.css";

function Students() {

const departments = [
  "CS",
  "CT",
  "IT",
  "BCOM",
  "BCA",
  "BBA"
];

const years = [
  "1st Year",
  "2nd Year",
  "3rd Year"
];

const [students, setStudents] = useState([]);

const [formData, setFormData] = useState({
  id: "",
  name: "",
  department: "",
  year: "",
  email: ""
});


// Load students from localStorage
useEffect(() => {

  const storedStudents = localStorage.getItem("students");

  if(storedStudents){
    setStudents(JSON.parse(storedStudents));
  }

}, []);


// Input change
const handleChange = (e) => {

  const { name, value } = e.target;

  setFormData({
    ...formData,
    [name]: value
  });

};


// Add Student
const addStudent = () => {

  if(
    !formData.id ||
    !formData.name ||
    !formData.department ||
    !formData.year ||
    !formData.email
  ){
    alert("Please fill all fields");
    return;
  }

  // Prevent duplicate ID
  const duplicate = students.find(
    (s) => s.id === formData.id
  );

  if(duplicate){
    alert("Student ID already exists");
    return;
  }

  const updatedStudents = [...students, formData];

  setStudents(updatedStudents);

  localStorage.setItem(
    "students",
    JSON.stringify(updatedStudents)
  );

  // Reset form
  setFormData({
    id: "",
    name: "",
    department: "",
    year: "",
    email: ""
  });

};


// Delete Student
const deleteStudent = (index) => {

  const updatedStudents =
    students.filter((_, i) => i !== index);

  setStudents(updatedStudents);

  localStorage.setItem(
    "students",
    JSON.stringify(updatedStudents)
  );

};


return (

<div className="studentPage">

<h2>Student Management</h2>

<div className="formBox">

<input
type="text"
name="id"
placeholder="Student ID"
value={formData.id}
onChange={handleChange}
/>

<input
type="text"
name="name"
placeholder="Name"
value={formData.name}
onChange={handleChange}
/>


{/* Department Dropdown */}

<select
name="department"
value={formData.department}
onChange={handleChange}
>

<option value="">Select Department</option>

{departments.map((dept,index)=>(
<option key={index} value={dept}>
{dept}
</option>
))}

</select>


{/* Year Dropdown */}

<select
name="year"
value={formData.year}
onChange={handleChange}
>

<option value="">Select Year</option>

{years.map((yr,index)=>(
<option key={index} value={yr}>
{yr}
</option>
))}

</select>


<input
type="email"
name="email"
placeholder="Email"
value={formData.email}
onChange={handleChange}
/>

<button onClick={addStudent}>
Add Student
</button>

</div>


<div className="tableBox">

<table>

<thead>

<tr>
<th>ID</th>
<th>Name</th>
<th>Department</th>
<th>Year</th>
<th>Email</th>
<th>Action</th>
</tr>

</thead>

<tbody>

{students.length === 0 ? (

<tr>
<td colSpan="6" className="noData">
No Students Found
</td>
</tr>

) : (

students.map((student, index) => (

<tr key={index}>

<td>{student.id}</td>
<td>{student.name}</td>
<td>{student.department}</td>
<td>{student.year}</td>
<td>{student.email}</td>

<td>

<button
className="deleteBtn"
onClick={() => deleteStudent(index)}
>
Delete
</button>

</td>

</tr>

))

)}

</tbody>

</table>

</div>

</div>

);

}

export default Students;
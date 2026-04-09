import React, { useState, useEffect } from "react";
import "./Faculty.css";

function Faculty() {

const departments = ["CS","CT","IT","BCOM","BCA","BBA"];

const designations = [
"Professor",
"Assistant Professor",
"Associate Professor",
"Lecturer"
];

const [faculty,setFaculty] = useState([]);

const [formData,setFormData] = useState({
id:"",
name:"",
department:"",
designation:"",
email:""
});

const [editIndex,setEditIndex] = useState(null);


// Load faculty from localStorage
useEffect(()=>{

const savedFaculty =
JSON.parse(localStorage.getItem("faculty")) || [];

setFaculty(savedFaculty);

},[]);


// Handle input change
const handleChange = (e)=>{

const {name,value} = e.target;

setFormData({
...formData,
[name]:value
});

};


// Add or Update Faculty
const addFaculty = ()=>{

if(!formData.id || !formData.name){
alert("Please fill Faculty ID and Name");
return;
}

// Prevent duplicate ID
const duplicate = faculty.find(
(f)=> f.id === formData.id
);

if(duplicate && editIndex === null){
alert("Faculty ID already exists");
return;
}

let updatedFaculty;

if(editIndex !== null){

updatedFaculty = faculty.map((f,i)=>
i === editIndex ? formData : f
);

setEditIndex(null);

}else{

updatedFaculty = [...faculty,formData];

}

setFaculty(updatedFaculty);

localStorage.setItem(
"faculty",
JSON.stringify(updatedFaculty)
);


// Reset form
setFormData({
id:"",
name:"",
department:"",
designation:"",
email:""
});

};


// Edit faculty
const editFaculty = (index)=>{

setFormData(faculty[index]);
setEditIndex(index);

};


// Delete faculty
const deleteFaculty = (index)=>{

if(!window.confirm("Delete this faculty?")) return;

const updatedFaculty =
faculty.filter((_,i)=> i !== index);

setFaculty(updatedFaculty);

localStorage.setItem(
"faculty",
JSON.stringify(updatedFaculty)
);

};


return(

<div className="facultyPage">

<h2>Faculty Management</h2>


{/* Faculty Form */}

<div className="formBox">

<input
type="text"
name="id"
placeholder="Faculty ID"
value={formData.id}
onChange={handleChange}
/>

<input
type="text"
name="name"
placeholder="Faculty Name"
value={formData.name}
onChange={handleChange}
/>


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


<select
name="designation"
value={formData.designation}
onChange={handleChange}
>

<option value="">Select Designation</option>

{designations.map((d,index)=>(
<option key={index} value={d}>
{d}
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


<button onClick={addFaculty}>

{editIndex !== null ? "Update Faculty" : "Add Faculty"}

</button>

</div>


{/* Faculty Table */}

<div className="tableBox">

<table>

<thead>

<tr>
<th>ID</th>
<th>Name</th>
<th>Department</th>
<th>Designation</th>
<th>Email</th>
<th>Actions</th>
</tr>

</thead>

<tbody>

{faculty.length === 0 ? (

<tr>
<td colSpan="6" className="noData">
No Faculty Found
</td>
</tr>

):(faculty.map((f,index)=>(

<tr key={index}>

<td>{f.id}</td>
<td>{f.name}</td>
<td>{f.department}</td>
<td>{f.designation}</td>
<td>{f.email}</td>

<td>

<button
className="editBtn"
onClick={()=>editFaculty(index)}
>
Edit
</button>

<button
className="deleteBtn"
onClick={()=>deleteFaculty(index)}
>
Delete
</button>

</td>

</tr>

)))}

</tbody>

</table>

</div>

</div>

);

}

export default Faculty;
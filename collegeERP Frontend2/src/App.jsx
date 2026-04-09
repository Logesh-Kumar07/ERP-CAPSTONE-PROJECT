import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import { useAuth } from "./context/AuthContext";

/* Pages */

import Login from "./pages/Login";

import AdminDashboard from "./pages/AdminDashboard";
import StudentManagement from "./pages/StudentManagement";
import FacultyManagement from "./pages/FacultyManagement";
import Settings from "./pages/Settings";

import FacultyDashboard from "./pages/FacultyDashboard";
import MyClasses from "./pages/MyClasses";
import Attendance from "./pages/Attendance";
import UploadMarks from "./pages/UploadMarks";

import StudentDashboard from "./pages/StudentDashboard";
import Results from "./pages/Results";
import MyAttendance from "./pages/MyAttendance";
/* Protected Route */

const ProtectedRoute = ({ children, allowedRoles }) => {

const { user } = useAuth();

if (!user) {
return <Navigate to="/" replace />;
}

if (!allowedRoles.includes(user.role)) {
return <Navigate to={`/${user.role}`} replace />;
}

return children;

};

function App() {

const { user } = useAuth();


// ⭐ GLOBAL STUDENTS STATE

const [students, setStudents] = useState([
  
{
id:"101",
name:"John Doe",
department:"CS",
year:"1st Year",
attendance:85,
marks:78
},
{
id:"102",
name:"Logesh",
department:"CS",
year:"1st Year",
attendance:80,
marks:75
}
]);


// ⭐ ATTENDANCE STATE

const [presentStudents, setPresentStudents] = useState([]);


// ⭐ MARK PRESENT FUNCTION

const markPresent = (studentId) => {

if (!presentStudents.includes(studentId)) {

setPresentStudents([...presentStudents, studentId]);

}

};


// ⭐ CURRENT STUDENT FIND

const currentStudent = students.find(
(student) => student.name === user?.name
);


return (

<Routes>

{/* LOGIN */}

<Route path="/" element={<Login />} />


{/* MAIN LAYOUT */}

<Route element={<Layout />}>

{/* ================= ADMIN ================= */}

<Route
path="/admin"
element={
<ProtectedRoute allowedRoles={["admin"]}>
<AdminDashboard />
</ProtectedRoute>
}
/>


<Route
path="/admin/students"
element={
<ProtectedRoute allowedRoles={["admin"]}>
<StudentManagement
students={students}
setStudents={setStudents}
/>
</ProtectedRoute>
}
/>


<Route
path="/admin/faculty"
element={
<ProtectedRoute allowedRoles={["admin"]}>
<FacultyManagement />
</ProtectedRoute>
}
/>


<Route
path="/admin/settings"
element={
<ProtectedRoute allowedRoles={["admin"]}>
<Settings />
</ProtectedRoute>
}
/>



{/* ================= FACULTY ================= */}

<Route
path="/faculty"
element={
<ProtectedRoute allowedRoles={["faculty"]}>
<FacultyDashboard
totalStudents={students.length}
presentToday={presentStudents.length}
/>
</ProtectedRoute>
}
/>


<Route
path="/faculty/classes"
element={
<ProtectedRoute allowedRoles={["faculty"]}>
<MyClasses students={students} />
</ProtectedRoute>
}
/>


<Route
path="/faculty/attendance"
element={
<ProtectedRoute allowedRoles={["faculty"]}>
<Attendance
students={students}
markPresent={markPresent}
/>
</ProtectedRoute>
}
/>


<Route
path="/faculty/marks"
element={
<ProtectedRoute allowedRoles={["faculty"]}>
<UploadMarks
students={students}
setStudents={setStudents}
/>
</ProtectedRoute>
}
/>



{/* ================= STUDENT ================= */}

<Route
path="/student"
element={
<ProtectedRoute allowedRoles={["student"]}>
<StudentDashboard student={currentStudent} />
</ProtectedRoute>
}
/>


<Route
path="/student/results"
element={
<ProtectedRoute allowedRoles={["student"]}>
<Results student={currentStudent} />
</ProtectedRoute>
}
/>
<Route
path="/student/attendance"
element={
<ProtectedRoute allowedRoles={["student"]}>
<MyAttendance student={currentStudent} />
</ProtectedRoute>
}
/>

</Route>


{/* UNKNOWN ROUTE */}

<Route path="*" element={<Navigate to="/" replace />} />

</Routes>

);

}

export default App;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LogIn, Key, Mail } from "lucide-react";
import "./Login.css";

const Login = () => {

const [role, setRole] = useState("admin");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const { login } = useAuth();
const navigate = useNavigate();

const handleLogin = (e) => {

e.preventDefault();

let name = "Admin User";

if (role === "faculty") name = "Prof. Smith";
if (role === "student") name = "John Doe";

login(role, name);

navigate(`/${role}`);

};

return (

<div className="login-container">

<div className="login-card">

<div className="login-header">

<div className="login-logo">
<div className="logo-icon-large">C</div>
</div>

<h1>EduCore ERP</h1>
<p>Sign in to manage your portal</p>

</div>

<form onSubmit={handleLogin} className="login-form">

<div className="role-selector">

<button
type="button"
className={`role-btn ${role === "admin" ? "active" : ""}`}
onClick={() => setRole("admin")}
>
Admin
</button>

<button
type="button"
className={`role-btn ${role === "faculty" ? "active" : ""}`}
onClick={() => setRole("faculty")}
>
Faculty
</button>

<button
type="button"
className={`role-btn ${role === "student" ? "active" : ""}`}
onClick={() => setRole("student")}
>
Student
</button>

</div>


<div className="input-group">

<label>Email Address</label>

<div className="input-with-icon">

<Mail size={18} className="input-icon" />

<input
type="email"
placeholder="Enter your email"
value={email}
onChange={(e) => setEmail(e.target.value)}
required
/>

</div>

</div>


<div className="input-group">

<label>Password</label>

<div className="input-with-icon">

<Key size={18} className="input-icon" />

<input
type="password"
placeholder="Enter your password"
value={password}
onChange={(e) => setPassword(e.target.value)}
required
/>

</div>

</div>


<button type="submit" className="login-btn">

<LogIn size={18} />

<span>Sign In</span>

</button>

</form>

<div className="login-footer">

<p>
Demo Prototype: Select a role and enter any credentials to login.
</p>

</div>

</div>

</div>

);

};

export default Login;
import React, { useState, useEffect } from "react";
import "./Settings.css";

function Settings() {

  const [theme,setTheme] = useState("light");

  const [college,setCollege] = useState({
    name:"",
    address:"",
    email:"",
    phone:""
  });

  const [year,setYear] = useState("2024-2025");

  const [minAttendance,setMinAttendance] = useState(75);

  const [maintenance,setMaintenance] = useState(false);

  const [notifications,setNotifications] = useState({
    attendance:true,
    results:true,
    announcements:true
  });


  useEffect(()=>{

    const savedTheme = localStorage.getItem("theme");
    const savedCollege = JSON.parse(localStorage.getItem("college"));
    const savedYear = localStorage.getItem("academicYear");
    const savedAttendance = localStorage.getItem("minAttendance");
    const savedMaintenance = localStorage.getItem("maintenance");

    if(savedTheme) setTheme(savedTheme);
    if(savedCollege) setCollege(savedCollege);
    if(savedYear) setYear(savedYear);
    if(savedAttendance) setMinAttendance(savedAttendance);
    if(savedMaintenance) setMaintenance(savedMaintenance === "true");

  },[]);


  useEffect(()=>{

    document.body.className = theme;
    localStorage.setItem("theme",theme);

  },[theme]);


  const handleCollegeChange = (e)=>{

    setCollege({
      ...college,
      [e.target.name]:e.target.value
    });

  };


  const saveCollege = ()=>{

    localStorage.setItem(
      "college",
      JSON.stringify(college)
    );

    alert("College Information Saved");

  };


  const saveYear = ()=>{

    localStorage.setItem(
      "academicYear",
      year
    );

    alert("Academic Year Updated");

  };


  const saveAttendanceRule = ()=>{

    localStorage.setItem(
      "minAttendance",
      minAttendance
    );

    alert("Attendance Rule Saved");

  };


  const toggleNotification = (key)=>{

    setNotifications({
      ...notifications,
      [key]:!notifications[key]
    });

  };


  const toggleMaintenance = ()=>{

    const newValue = !maintenance;

    setMaintenance(newValue);

    localStorage.setItem(
      "maintenance",
      newValue
    );

  };


  const uploadLogo = (e)=>{

    const file = e.target.files[0];

    const reader = new FileReader();

    reader.onload = ()=>{

      localStorage.setItem(
        "collegeLogo",
        reader.result
      );

      alert("Logo Uploaded");

    };

    reader.readAsDataURL(file);

  };


  const resetSystem = ()=>{

    if(window.confirm("Reset all system data?")){

      localStorage.clear();

      alert("System Reset Completed");

      window.location.reload();

    }

  };


  return (

    <div className="settingsPage">

      <h2>System Settings</h2>


      {/* THEME */}

      <div className="settingsCard">

        <h3>Theme Settings</h3>

        <div className="themeToggle">

          <button
            className={theme==="light"?"active":""}
            onClick={()=>setTheme("light")}
          >
            Light
          </button>

          <button
            className={theme==="dark"?"active":""}
            onClick={()=>setTheme("dark")}
          >
            Dark
          </button>

        </div>

      </div>



      {/* COLLEGE INFO */}

      <div className="settingsCard">

        <h3>College Information</h3>

        <input
          type="text"
          name="name"
          placeholder="College Name"
          value={college.name}
          onChange={handleCollegeChange}
        />

        <input
          type="text"
          name="address"
          placeholder="Address"
          value={college.address}
          onChange={handleCollegeChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={college.email}
          onChange={handleCollegeChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={college.phone}
          onChange={handleCollegeChange}
        />

        <button onClick={saveCollege}>
          Save Information
        </button>

      </div>



      {/* ACADEMIC YEAR */}

      <div className="settingsCard">

        <h3>Academic Year</h3>

        <input
          value={year}
          onChange={(e)=>setYear(e.target.value)}
        />

        <button onClick={saveYear}>
          Save Academic Year
        </button>

      </div>



      {/* ATTENDANCE RULE */}

      <div className="settingsCard">

        <h3>Attendance Rules</h3>

        <input
          type="number"
          value={minAttendance}
          onChange={(e)=>setMinAttendance(e.target.value)}
        />

        <button onClick={saveAttendanceRule}>
          Save Rule
        </button>

      </div>



      {/* NOTIFICATIONS */}

      <div className="settingsCard">

        <h3>Notification Settings</h3>

        <div className="toggleRow">
          <label>Attendance Alerts</label>
          <input
            type="checkbox"
            checked={notifications.attendance}
            onChange={()=>toggleNotification("attendance")}
          />
        </div>

        <div className="toggleRow">
          <label>Result Alerts</label>
          <input
            type="checkbox"
            checked={notifications.results}
            onChange={()=>toggleNotification("results")}
          />
        </div>

        <div className="toggleRow">
          <label>Announcements</label>
          <input
            type="checkbox"
            checked={notifications.announcements}
            onChange={()=>toggleNotification("announcements")}
          />
        </div>

      </div>



      {/* BRANDING */}

      <div className="settingsCard">

        <h3>System Branding</h3>

        <input
          type="file"
          onChange={uploadLogo}
        />

      </div>



      {/* MAINTENANCE */}

      <div className="settingsCard">

        <h3>Maintenance Mode</h3>

        <button onClick={toggleMaintenance}>

          {maintenance
            ? "Disable Maintenance"
            : "Enable Maintenance"}

        </button>

      </div>



      {/* RESET */}

      <div className="settingsCard">

        <h3>System Reset</h3>

        <button
          className="dangerBtn"
          onClick={resetSystem}
        >
          Reset All System Data
        </button>

      </div>


    </div>

  );

}

export default Settings;
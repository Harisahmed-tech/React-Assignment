 import  StudentCard from './component/StudentCard.jsx'
import React from "react";

function App() {
  return (
    <div>
      <h1  style={{ color: "Black" }}>Student Information</h1>

      <StudentCard
        name="Haris Ahmed khan"
        course="Web Development"
        semester="2nd sem"
        RollNO="7948"
        GPA="3.1"
      />

      <StudentCard
        name="Sarim Ahmed"
        course="Computer Science"
        semester="7th sem"
        RollNO="7948"
        GPA="3.2"
      />

      <StudentCard
        name="Anus khan"
        course="Mechanical Engineering"
        semester="6th sem"
        RollNO="7948"
        GPA="3.5"
      />

      <StudentCard
        name="Ali Rajput"
        course="Software Engineering"
        semester="5th sem"
        RollNO="7948"
        GPA="3.5"
      />
    </div>
  );
}

export default App;
import React from "react";

import "./style.css";

function Home() {

  const employees = [

    {
      id: 1,
      name: "Abitha",
      age: 25,
      role: "Software engineer",
      location: "Kerala",
      skills: "React",
    },

    {
      id: 2,
      name: "Amal raj",
      age: 27,
      role: "operation lead",
      location: "Kochi",
      skills: "management",
    },

    {
      id: 3,
      name: "Nynika",
      age: 27,
      role: "Backend Developer",
      location: "Thrissur",
      skills: "Node JS",
    },

    {
      id: 4,
      name: "Nyha",
      age: 23,
      role: "Tester",
      location: "Calicut",
      skills: "Manual Testing",
    },

    {
      id: 5,
      name: "Baby",
      age: 29,
      role: "Full Stack Developer",
      location: "Bangalore",
      skills: "MERN Stack",
    },
  ];

  return (

    <div className="container">

      <h1 className="title">Employee Details</h1>

      <div className="card-container">

        {employees.map((employee) => (

          <div className="card" key={employee.id}>

            <h2>{employee.name}</h2>

            <p>
              <strong>Age:</strong> {employee.age}
            </p>

            <p>
              <strong>Role:</strong> {employee.role}
            </p>

            <p>
              <strong>Location:</strong> {employee.location}
            </p>

            <p>
              <strong>Skills:</strong> {employee.skills}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Home;
import React, { useState } from "react";

function App() {
  const jobs = [
    { id: 1, role: "Frontend Developer", company: "TCS", location: "Chennai", details: "React.js Developer" },
    { id: 2, role: "Backend Developer", company: "Infosys", location: "Bangalore", details: "Node.js Developer" },
    { id: 3, role: "UI Designer", company: "Wipro", location: "Hyderabad", details: "UI/UX Designer" }
  ];

  const [role, setRole] = useState("");
  const [location, setLocation] = useState("");
  const [savedJobs, setSavedJobs] = useState([]);

  const filteredJobs = jobs.filter(
    (job) =>
      job.role.toLowerCase().includes(role.toLowerCase()) &&
      job.location.toLowerCase().includes(location.toLowerCase())
  );

  const saveJob = (job) => {
    if (!savedJobs.some((j) => j.id === job.id)) {
      setSavedJobs([...savedJobs, job]);
    }
  };

  return (
    <>
      <style>{`
        body{
          font-family:Arial,sans-serif;
          background:#f2f2f2;
        }
        .container{
          width:70%;
          margin:auto;
          text-align:center;
        }
        input{
          padding:8px;
          margin:10px;
          width:220px;
        }
        .card{
          background:#fff;
          padding:15px;
          margin:15px 0;
          border:1px solid #ccc;
          border-radius:5px;
          text-align:left;
        }
        button{
          background:blue;
          color:white;
          border:none;
          padding:8px 15px;
          cursor:pointer;
          border-radius:4px;
        }
        button:hover{
          background:darkblue;
        }
        .saved{
          background:#d4edda;
          padding:10px;
          margin:5px;
          border-radius:5px;
        }
      `}</style>

      <div className="container">
        <h1>Job Portal</h1>

        <input
          type="text"
          placeholder="Search Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <input
          type="text"
          placeholder="Search Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        {filteredJobs.map((job) => (
          <div className="card" key={job.id}>
            <h3>{job.role}</h3>
            <p><b>Company:</b> {job.company}</p>
            <p><b>Location:</b> {job.location}</p>
            <p><b>Details:</b> {job.details}</p>

            <button onClick={() => saveJob(job)}>
              Bookmark
            </button>
          </div>
        ))}

        <h2>Saved Jobs</h2>

        {savedJobs.map((job) => (
          <div className="saved" key={job.id}>
            {job.role} - {job.company}
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
        
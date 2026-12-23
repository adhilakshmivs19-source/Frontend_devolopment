import "../assets/styles/dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">

      <h1>Student Dashboard</h1>

      <div className="dashboard-cards">

        <div className="card">
          <h2>12</h2>
          <p>Total Courses</p>
        </div>

        <div className="card">
          <h2>5</h2>
          <p>Enrolled Courses</p>
        </div>

        <div className="card">
          <h2>3</h2>
          <p>Completed Courses</p>
        </div>

        <div className="card">
          <h2>85%</h2>
          <p>Progress</p>
        </div>

      </div>

      <div className="recent">
        <h2>Recent Activity</h2>

        <ul>
          <li>✔ Enrolled in React Development</li>
          <li>✔ Completed HTML & CSS</li>
          <li>✔ Started Machine Learning</li>
        </ul>
      </div>

    </div>
  );
}

export default Dashboard;
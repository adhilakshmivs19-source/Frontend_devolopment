import { useEffect, useState } from "react";
import "../assets/styles/apiCourses.css";

function ApiCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setCourses(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 className="loading">Loading Courses...</h2>;
  }

  return (
    <div className="api-page">
      <h1>API Courses</h1>

      <div className="api-grid">
        {courses.map((course) => (
          <div className="api-card" key={course.id}>
            <img src={course.image} alt={course.title} />

            <h3>{course.title}</h3>

            <p>₹ {Math.round(course.price * 85)}</p>

            <button>View Course</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ApiCourses;
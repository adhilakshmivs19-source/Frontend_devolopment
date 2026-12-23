import { Link } from "react-router-dom";
import "../assets/styles/courseCard.css";

function CourseCard({ course }) {
  return (
    <div className="course-card">

      {/* Course Image */}
      <div className="course-image-wrapper">
        <img
          src={course.image}
          alt={course.title}
          className="course-image"
        />
      </div>

      {/* Course Details */}
      <div className="course-content">

        <h3>{course.title}</h3>

        <p>
          <strong>Instructor:</strong> {course.instructor}
        </p>

        <p>
          <strong>Duration:</strong> {course.duration}
        </p>

        <p>
          <strong>Fee:</strong> ₹{course.fee}
        </p>

        <p className="rating">
          ⭐ {course.rating}
        </p>

        <Link
          to={`/course/${course.id}`}
          className="details-link"
        >
          View Details
        </Link>

      </div>
    </div>
  );
}

export default CourseCard;
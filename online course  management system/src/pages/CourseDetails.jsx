import { useParams, useNavigate } from "react-router-dom";
import courses from "../data/courses";
import "../assets/styles/courseDetails.css";

function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const course = courses.find(
    (item) => item.id === Number(id)
  );

  if (!course) {
    return (
      <div className="course-not-found">
        <h2>Course Not Found</h2>

        <button onClick={() => navigate("/courses")}>
          Back to Courses
        </button>
      </div>
    );
  }

  const handleEnroll = () => {
    navigate("/register");
  };

  return (
    <div className="course-details">

      {course.image && (
        <img
          src={course.image}
          alt={course.title}
          className="details-image"
        />
      )}

      <div className="details-content">

        <h1>{course.title}</h1>

        <p>
          <strong>Instructor:</strong> {course.instructor}
        </p>

        <p>
          <strong>Duration:</strong> {course.duration}
        </p>

        <p>
          <strong>Course Fee:</strong> ₹{course.fee}
        </p>

        <p>
          <strong>Rating:</strong> ⭐ {course.rating}
        </p>

        <p>
          <strong>Category:</strong> {course.category}
        </p>

        <div className="details-buttons">

          <button onClick={handleEnroll}>
            Enroll Now
          </button>

          <button
            className="back-btn"
            onClick={() => navigate("/courses")}
          >
            Back to Courses
          </button>

        </div>

      </div>
    </div>
  );
}

export default CourseDetails;
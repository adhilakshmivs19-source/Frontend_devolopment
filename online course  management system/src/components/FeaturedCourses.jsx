import "../assets/styles/featuredCourses.css";

function FeaturedCourses() {
  return (
    <section className="featured">
      <h2>Featured Courses</h2>

      <div className="course-grid">

        <div className="course-card">
          <div className="course-image"></div>

          <h3>React Development</h3>

          <p>Instructor : John David</p>

          <p>⭐ 4.8</p>

          <p>₹4999</p>

          <button>Enroll Now</button>
        </div>

        <div className="course-card">
          <div className="course-image"></div>

          <h3>Python Programming</h3>

          <p>Instructor : Sarah Wilson</p>

          <p>⭐ 4.7</p>

          <p>₹3999</p>

          <button>Enroll Now</button>
        </div>

        <div className="course-card">
          <div className="course-image"></div>

          <h3>UI / UX Design</h3>

          <p>Instructor : Michael Lee</p>

          <p>⭐ 4.9</p>

          <p>₹2999</p>

          <button>Enroll Now</button>
        </div>

      </div>
    </section>
  );
}

export default FeaturedCourses;
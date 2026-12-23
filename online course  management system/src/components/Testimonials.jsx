import "../assets/styles/testimonials.css";

function Testimonials() {
  return (
    <section className="testimonials">
      <h2>What Our Students Say</h2>

      <div className="testimonial-grid">

        <div className="testimonial-card">
          <div className="profile">A</div>

          <h3>Adhilakshmi S</h3>

          <span>⭐⭐⭐⭐⭐</span>

          <p>
            The React course helped me build real-world projects and improve my frontend development skills.
          </p>
        </div>

        <div className="testimonial-card">
          <div className="profile">R</div>

          <h3>Rahul Kumar</h3>

          <span>⭐⭐⭐⭐⭐</span>

          <p>
            The instructors explained every topic clearly. I highly recommend this platform.
          </p>
        </div>

        <div className="testimonial-card">
          <div className="profile">P</div>

          <h3>Priya Sharma</h3>

          <span>⭐⭐⭐⭐⭐</span>

          <p>
            Excellent learning experience with practical projects and certifications.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Testimonials;
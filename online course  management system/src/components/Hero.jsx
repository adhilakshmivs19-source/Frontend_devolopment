import { Link } from "react-router-dom";
import "../assets/styles/hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <h1>Learn Without Limits</h1>

        <p>
          Build your career with industry-ready online courses
          taught by expert instructors.
        </p>

        <div className="hero-buttons">

          <Link to="/courses" className="hero-btn primary-btn">
            Explore Courses
          </Link>

          <Link to="/course/1" className="hero-btn secondary-btn">
            View Details
          </Link>

        </div>

      </div>

    </section>
  );
}

export default Hero;
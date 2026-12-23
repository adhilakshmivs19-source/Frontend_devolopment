import "../assets/styles/whyChooseUs.css";

function WhyChooseUs() {
  return (
    <section className="why">
      <h2>Why Choose Us</h2>

      <div className="why-grid">
        <div className="why-card">
          <h3>👨‍🏫 Expert Instructors</h3>
          <p>Learn from experienced industry professionals.</p>
        </div>

        <div className="why-card">
          <h3>📜 Certification</h3>
          <p>Get recognized certificates after course completion.</p>
        </div>

        <div className="why-card">
          <h3>💻 Online Learning</h3>
          <p>Access your courses anytime and anywhere.</p>
        </div>

        <div className="why-card">
          <h3>💰 Affordable Fees</h3>
          <p>Quality education at budget-friendly prices.</p>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
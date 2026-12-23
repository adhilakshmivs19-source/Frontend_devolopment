import "../assets/styles/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h2>CourseHub</h2>
          <p>
            Learn. Grow. Succeed.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>

          <ul>
            <li>Home</li>
            <li>Courses</li>
            <li>Register</li>
            <li>Login</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>

          <p>📧 support@coursehub.com</p>
          <p>📞 +91 9876543210</p>
          <p>📍 Chennai, Tamil Nadu</p>
        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 CourseHub. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;
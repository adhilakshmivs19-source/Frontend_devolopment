import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/styles/register.css";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    gender: "",
    course: "",
    terms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.fullName ||
      !form.email ||
      !form.mobile ||
      !form.password ||
      !form.confirmPassword ||
      !form.gender ||
      !form.course
    ) {
      alert("Please fill all required fields.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    if (!form.terms) {
      alert("Please accept the Terms & Conditions.");
      return;
    }

    // Get existing users
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Check duplicate email
    const userExists = users.find(
      (user) => user.email === form.email
    );

    if (userExists) {
      alert("Email already registered.");
      return;
    }

    // Save new user
    users.push(form);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful!");

    // Reset form
    setForm({
      fullName: "",
      email: "",
      mobile: "",
      password: "",
      confirmPassword: "",
      gender: "",
      course: "",
      terms: false,
    });

    // Redirect to Login page
    navigate("/login");
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h1>Student Registration</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={form.fullName}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
          />

          <input
            type="text"
            name="mobile"
            placeholder="Mobile Number"
            value={form.mobile}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
          />

          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          <select
            name="course"
            value={form.course}
            onChange={handleChange}
          >
            <option value="">Select Course</option>
            <option value="React Development">React Development</option>
            <option value="Python Programming">Python Programming</option>
            <option value="UI/UX Design">UI/UX Design</option>
            <option value="Java Programming">Java Programming</option>
            <option value="Data Science">Data Science</option>
            <option value="Machine Learning">Machine Learning</option>
            <option value="Power BI">Power BI</option>
          </select>

          <label className="checkbox">
            <input
              type="checkbox"
              name="terms"
              checked={form.terms}
              onChange={handleChange}
            />
            I accept the Terms & Conditions
          </label>

          <button type="submit">Register</button>
        </form>
      </div>
    </div>
  );
}

export default Register;
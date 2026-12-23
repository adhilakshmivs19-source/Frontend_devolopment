import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/styles/login.css";

function Login() {
  const navigate = useNavigate();

  const [login, setLogin] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setLogin({
      ...login,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!login.email || !login.password) {
      alert("Please fill all fields");
      return;
    }

    alert("Login Successful");
    navigate("/dashboard");
  };

  return (
    <div className="login-page">
      <div className="login-box">

        <h1>Student Login</h1>

        <p>Login to continue your learning.</p>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={login.email}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={login.password}
            onChange={handleChange}
          />

          <label className="remember">
            <input type="checkbox" />
            Remember Me
          </label>

          <button type="submit">
            Login
          </button>

        </form>

      </div>
    </div>
  );
}

export default Login;
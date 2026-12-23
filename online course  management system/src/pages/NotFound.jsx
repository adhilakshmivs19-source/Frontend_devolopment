import { Link } from "react-router-dom";
import "../assets/styles/notFound.css";

function NotFound() {
  return (
    <div className="notfound-container">
      <h1>404</h1>

      <h2>Page Not Found</h2>

      <p>
        Sorry! The page you are looking for doesn't exist.
      </p>

      <Link to="/">
        <button>Go Back Home</button>
      </Link>
    </div>
  );
}

export default NotFound;
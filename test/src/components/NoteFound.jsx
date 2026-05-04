import { Link } from "react-router-dom";
import "../assets/css/NotFound.css";

function NotFound() {
    return (
        <div className="notfound-container">

            <h1 className="nf-code">404</h1>

            <h2 className="nf-title">Page Not Found</h2>

            <p className="nf-text">
                Oops! The page you are looking for doesn’t exist.
            </p>

            <Link to="/" className="nf-btn">
                Go to Home
            </Link>

        </div>
    );
}

export default NotFound;
import { Link } from "react-router-dom";
import "../assets/css/ErrorPage.css";

function ErrorPage() {
    return (
        <div className="error-container">

            <h1 className="error-title">Oops!</h1>

            <h2 className="error-subtitle">
                Something went wrong
            </h2>

            <p className="error-text">
                An unexpected error has occurred.
            </p>

            <Link to="/" className="error-btn">
                Back to Home
            </Link>

        </div>
    );
}

export default ErrorPage;
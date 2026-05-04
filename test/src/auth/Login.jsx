import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../assets/css/Auth.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        if (email === "test@gmail.com" && password === "1234") {
            navigate("/"); // ✅ fixed
        } else {
            alert("Invalid credentials");
        }
    };

    return (
        <div className="auth-container">

            <div className="auth-card">

                <div className="auth-header">
                    <h2>Welcome Back</h2>
                    <p>Login to your account</p>
                </div>

                <form onSubmit={handleLogin} className="auth-form">

                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div className="forgot">
                        <a href="#">Forgot Password?</a>
                    </div>

                    <button type="submit" className="auth-btn">
                        Login
                    </button>

                    <div className="divider">
                        <hr /><span>OR</span><hr />
                    </div>

                    <button type="button" className="google-btn">
                        Continue with Google
                    </button>
                </form>

                <p className="switch-text">
                    Don’t have an account?{" "}
                    <Link to="/register">Sign up</Link>
                </p>

            </div>
        </div>
    );
}

export default Login;
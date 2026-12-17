
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { useAuth } from "../context/authContext";

function Login({ cart }) {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const cartCount = cart.reduce(
    (total, item) => total + (item.quantity || 1), 0
  );

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const user = users.find(
      (item) =>
        item.email === email.trim().toLowerCase() &&
        item.password === password
    );

    if (!user) {
      setError("Invalid email or password. Please try again.");
      return;
    }

    const loggedInUser = {
      name: user.name,
      email: user.email,
      phone: user.phone || "",
    };

    login(loggedInUser);
    navigate("/account");
  };

  return (
    <>
      <Navbar cartCount={cartCount} />

      <section className="auth-page">
        <div className="auth-container">
          <h1>Welcome Back</h1>
          <p>Sign in to continue your gifting journey.</p>

          <form onSubmit={handleLogin}>
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && <p className="auth-error">{error}</p>}

            <button type="submit">Login</button>
          </form>

          <p className="auth-switch">
            Don't have an account? <Link to="/signup">Sign Up</Link>
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Login;

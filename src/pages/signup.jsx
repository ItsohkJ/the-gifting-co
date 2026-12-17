
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { useAuth } from "../context/authContext";

function Signup({ cart }) {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const cartCount = cart.reduce(
    (total, item) => total + (item.quantity || 1), 0
  );

  const handleSignup = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const existingUser = users.find(
      (user) => user.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (existingUser) {
      setError("An account with this email already exists.");
      return;
    }

    const newUser = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      phone: "",
    };

    localStorage.setItem("users", JSON.stringify([...users, newUser]));

    localStorage.setItem("loggedInUser", JSON.stringify({
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone,
    }));

    localStorage.setItem("userProfile", JSON.stringify({
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone,
    }));

    navigate("/account");
  };

  return (
    <>
      <Navbar cartCount={cartCount} />

      <section className="auth-page">
        <div className="auth-container">
          <h1>Create Your Account</h1>
          <p>Join us and make every occasion special.</p>

          <form onSubmit={handleSignup}>
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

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
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && <p className="auth-error">{error}</p>}

            <button type="submit">Create Account</button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Signup;

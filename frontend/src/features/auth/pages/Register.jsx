import "../styles/Register.scss";
import FormComponent from "../components/FormComponent";
import "../../shared/styles/button.scss";
import { useAuth } from "../hooks/useAuth";
import { useState } from "react";
import { useNavigate } from "react-router";
import {Link} from 'react-router';
import Navbar from '../../shared/components/Navbar';

const Register = () => {
  const { handleRegister } = useAuth();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");

    try {
      await handleRegister({
        username,
        email,
        password,
      });
      navigate("/app");
    } catch (err) {
      setError(
        err.response?.data?.Message ||
          err.response?.data?.message ||
          (err.response ? "Something went wrong, please try again" : "Cannot reach the server, please try again")
      );
    }
  }

  return (
    <div>
      <Navbar />
      <main className="register-page">
        <div className="form-container">
          <h1>Register</h1>

          <form onSubmit={handleSubmit}>
            <FormComponent
              label="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              type="text"
              name="username"
              placeholder="Enter your username"
            />

            <FormComponent
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              name="email"
              placeholder="Enter your email"
            />

            <FormComponent
              label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              name="password"
              placeholder="Enter your password"
            />

            {error && <p className="auth-error" style={{color:"#ff5c5c", margin:"0 0 12px"}}>{error}</p>}
            <button type="submit">Register</button>

            <p className="auth-switch">
                Already have an account? <Link  style={{color:"red"}} to="/login">Login</Link>
            </p>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Register;